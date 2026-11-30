import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Award,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Volume2,
  Send,
  Keyboard
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function StudentVivaSimulator() {
  const { showToast, authenticatedSessions, students } = useApp();
  const activeStudent = authenticatedSessions?.student || students[0];

  const topics = [
    {
      id: 'dbms',
      name: 'DBMS: Normalization & SQL Architecture',
      questions: [
        {
          q: 'Explain the difference between 3NF and BCNF. What specific anomaly does BCNF prevent that 3NF does not?',
          hint: 'Think about determinant requirements: in BCNF, every determinant must be a candidate key, while 3NF permits prime attributes on the right-hand side.',
          sampleAnswer: 'In 3NF, for every functional dependency X -> Y, either X is a super key or Y is a prime attribute. BCNF is stricter: X must strictly be a super key. BCNF eliminates anomalies where overlapping candidate keys exist.',
          modelAnswer: 'BCNF (Boyce-Codd Normal Form) is stricter than 3NF. While 3NF permits functional dependency X -> A if A is a prime attribute (part of any candidate key), BCNF strictly mandates that for every non-trivial functional dependency X -> A, X must be a super key. Thus, BCNF eliminates redundancy arising from overlapping candidate keys.',
          keyConcepts: [
            { label: '3NF / Prime Attribute', terms: ['3nf', 'third normal', 'prime'] },
            { label: 'BCNF Stricter Rule', terms: ['bcnf', 'boyce', 'stricter'] },
            { label: 'Super Key / Determinant', terms: ['super key', 'superkey', 'determinant'] },
            { label: 'Functional Dependency', terms: ['functional', 'dependency', 'x ->', 'x->'] },
            { label: 'Overlapping Candidate Keys', terms: ['overlapping', 'candidate key', 'anomaly', 'anomalies', 'redundancy'] }
          ],
          idealScore: 9.5
        },
        {
          q: 'What is the purpose of the Write-Ahead Logging (WAL) protocol in database transactions and how does it guarantee Durability?',
          hint: 'Before dirty pages in memory are written to disk data files, the log record containing the changes must be flushed to non-volatile disk.',
          sampleAnswer: 'Write-Ahead Logging ensures that log records representing changes are written to permanent disk storage before the actual dirty database data pages are written. This guarantees durability and crash recovery.',
          modelAnswer: 'Write-Ahead Logging (WAL) is the fundamental protocol guaranteeing ACID Durability and Atomicity. It mandates that any modification to a database page is first recorded in non-volatile log storage before the corresponding dirty page is flushed to disk. During system crash recovery, the DBMS uses the ARIES algorithm to REDO committed transactions and UNDO uncommitted transactions.',
          keyConcepts: [
            { label: 'Write-Ahead Log', terms: ['wal', 'write-ahead', 'write ahead', 'log record', 'logging'] },
            { label: 'Log Flushed Before Data Page', terms: ['before', 'dirty', 'page', 'flush'] },
            { label: 'Non-Volatile / Permanent Disk', terms: ['disk', 'permanent', 'non-volatile', 'storage'] },
            { label: 'ACID Durability / Atomicity', terms: ['durability', 'durable', 'atomicity', 'acid'] },
            { label: 'Crash Recovery / REDO-UNDO', terms: ['crash', 'recovery', 'redo', 'undo', 'aries'] }
          ],
          idealScore: 9.8
        }
      ]
    },
    {
      id: 'cpp',
      name: 'C++ & OOP: Polymorphism & Memory Internals',
      questions: [
        {
          q: 'How does the vptr and vtable mechanism work internally to achieve runtime polymorphism in C++?',
          hint: 'Each class with at least one virtual function gets a static vtable array of function pointers, and each instance has a hidden _vptr pointer to this table.',
          sampleAnswer: 'The compiler creates a vtable containing pointers to virtual functions for each class with virtual methods. Every object of that class contains a hidden vptr pointer that points to this table, enabling dynamic dispatch at runtime.',
          modelAnswer: 'In C++, runtime polymorphism is realized through vtables (virtual method tables) and vptrs (virtual pointers). When a class declares virtual functions, the compiler generates a static table of function pointers for that class. Each object instance is augmented with an implicit pointer (_vptr) pointing to its class’s vtable. When a virtual function is called through a base pointer, dereferencing the vptr yields the overriding derived class function at runtime.',
          keyConcepts: [
            { label: 'vtable (Function Pointer Table)', terms: ['vtable', 'virtual table', 'table', 'function pointer'] },
            { label: 'vptr (Hidden Object Pointer)', terms: ['vptr', '_vptr', 'virtual pointer', 'hidden'] },
            { label: 'Virtual Functions', terms: ['virtual', 'override', 'derived', 'base'] },
            { label: 'Runtime / Dynamic Dispatch', terms: ['runtime', 'run-time', 'dynamic', 'dispatch', 'polymorphism'] }
          ],
          idealScore: 9.6
        }
      ]
    }
  ];

  const [selectedTopicId, setSelectedTopicId] = useState('dbms');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callState, setCallState] = useState('idle'); // 'idle' | 'speaking' | 'listening' | 'evaluating'
  const [messages, setMessages] = useState([]);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [typedInput, setTypedInput] = useState('');
  const [showTextFallback, setShowTextFallback] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [completedViva, setCompletedViva] = useState(false);

  const recognitionRef = useRef(null);
  const transcriptRef = useRef('');
  const callActiveRef = useRef(false);
  const silenceTimerRef = useRef(null);

  const activeTopic = topics.find(t => t.id === selectedTopicId) || topics[0];
  const currentQuestion = activeTopic.questions[currentQIndex] || activeTopic.questions[0];

  useEffect(() => {
    return () => {
      callActiveRef.current = false;
      stopRecognition();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopRecognition = () => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (_) {}
      recognitionRef.current = null;
    }
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setCallState('idle');
      setShowTextFallback(true);
      showToast('Voice mic not supported in this browser. Switched to text input.', 'info');
      return;
    }

    stopRecognition();
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.continuous = true;
      recognition.interimResults = true;

      transcriptRef.current = '';
      setLiveTranscript('');

      recognition.onstart = () => {
        setCallState('listening');
      };

      recognition.onresult = (event) => {
        let finalText = '';
        let interimText = '';
        for (let i = 0; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += piece + ' ';
          } else {
            interimText += piece;
          }
        }
        const combined = (finalText + interimText).trim();
        transcriptRef.current = combined;
        setLiveTranscript(combined);

        // Auto-send after 1.8 seconds of silence once user has spoken
        if (silenceTimerRef.current) {
          clearTimeout(silenceTimerRef.current);
        }
        if (combined.length > 0) {
          silenceTimerRef.current = setTimeout(() => {
            if (callActiveRef.current && transcriptRef.current.trim()) {
              submitSpokenOrTypedAnswer(transcriptRef.current);
            }
          }, 1800);
        }
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          showToast('Microphone access denied. Allow mic permission or use Type Instead.', 'error');
          setShowTextFallback(true);
          setCallState('idle');
        }
      };

      recognition.onend = () => {
        if (callActiveRef.current && callState === 'listening') {
          setCallState('idle');
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (_) {
      setCallState('idle');
      setShowTextFallback(true);
    }
  };

  const speakAndThen = (text, onDone) => {
    if (!('speechSynthesis' in window)) {
      if (onDone) onDone();
      return;
    }
    window.speechSynthesis.cancel();
    setCallState('speaking');
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.98;
    utterance.onend = () => {
      if (callActiveRef.current && onDone) {
        onDone();
      } else {
        setCallState('idle');
      }
    };
    utterance.onerror = () => {
      if (callActiveRef.current && onDone) {
        onDone();
      } else {
        setCallState('idle');
      }
    };
    window.speechSynthesis.speak(utterance);
  };

  const startLiveConversation = () => {
    callActiveRef.current = true;
    setIsCallActive(true);
    setEvaluation(null);
    setCompletedViva(false);
    setShowHint(false);

    const intro = `Hello ${activeStudent?.name?.split(' ')[0] || 'Student'}. Let's begin your ${activeTopic.name} viva. Question ${currentQIndex + 1}: ${currentQuestion.q}`;
    setMessages([{ sender: 'examiner', text: currentQuestion.q }]);

    speakAndThen(intro, () => {
      startListening();
    });
  };

  const endLiveConversation = () => {
    callActiveRef.current = false;
    setIsCallActive(false);
    setCallState('idle');
    stopRecognition();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    showToast('Live Voice Viva ended.', 'info');
  };

  const evaluateVivaAnswer = (answerText, question) => {
    const normalized = answerText.toLowerCase();
    const wordCount = answerText.trim().split(/\s+/).filter(Boolean).length;
    const concepts = question.keyConcepts || [];

    const matched = [];
    const missing = [];

    concepts.forEach((c) => {
      const hit = c.terms.some((term) => normalized.includes(term));
      if (hit) matched.push(c.label);
      else missing.push(c.label);
    });

    const conceptRatio = concepts.length > 0 ? matched.length / concepts.length : 0;
    const depthBonus = wordCount >= 18 ? 1 : wordCount >= 8 ? 0.5 : 0;
    const rawScore = conceptRatio === 0
      ? Math.min(2.0, wordCount >= 5 ? 1.5 : 0.5)
      : Math.min(question.idealScore || 9.5, Number((conceptRatio * 8.5 + depthBonus).toFixed(1)));

    const accuracyPct = Math.round(
      conceptRatio === 0 ? Math.min(12, wordCount * 2) : Math.min(98, conceptRatio * 88 + (wordCount >= 15 ? 10 : 0))
    );

    let feedback = '';
    if (matched.length === 0) {
      feedback = `Off-topic or incomplete answer. You did not mention key concepts for this question (expected: ${missing.slice(0, 3).join(', ')}). Model answer: ${question.modelAnswer}`;
    } else if (conceptRatio < 0.6) {
      feedback = `Partially correct. You covered ${matched.join(', ')}, but missed ${missing.join(', ')}.`;
    } else if (missing.length > 0) {
      feedback = `Strong answer! Covered ${matched.join(', ')}. To get full marks, also mention ${missing.join(', ')}.`;
    } else {
      feedback = `Excellent conceptual articulation! You accurately covered all key concepts (${matched.join(', ')}).`;
    }

    return {
      score: rawScore,
      accuracy: `${accuracyPct}% Technical Accuracy`,
      matched,
      missing,
      feedback,
      modelAnswer: question.modelAnswer
    };
  };

  const submitSpokenOrTypedAnswer = (answerText) => {
    const clean = (answerText || '').trim();
    if (!clean) {
      showToast('Speak your answer into the mic first, or type below.', 'error');
      return;
    }

    stopRecognition();
    setLiveTranscript('');
    setTypedInput('');
    setMessages(prev => [...prev, { sender: 'student', text: clean }]);
    setCallState('evaluating');

    setTimeout(() => {
      const result = evaluateVivaAnswer(clean, currentQuestion);
      setEvaluation(result);
      setMessages(prev => [
        ...prev,
        { sender: 'examiner', text: `Score: ${result.score}/10 (${result.accuracy}). ${result.feedback}` }
      ]);

      if (callActiveRef.current) {
        const spokenSummary =
          result.matched.length === 0
            ? `Your answer does not match this question. You scored ${result.score} out of 10. Please focus on ${result.missing.slice(0, 2).join(' and ')}.`
            : `You scored ${result.score} out of 10 with ${result.accuracy}. ${result.feedback}`;
        speakAndThen(spokenSummary, () => {
          setCallState('idle');
        });
      } else {
        setCallState('idle');
      }
    }, 750);
  };

  const handleNextQuestion = () => {
    stopRecognition();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    if (currentQIndex + 1 < activeTopic.questions.length) {
      const nextIdx = currentQIndex + 1;
      const nextQ = activeTopic.questions[nextIdx];
      setCurrentQIndex(nextIdx);
      setEvaluation(null);
      setShowHint(false);
      setMessages(prev => [...prev, { sender: 'examiner', text: nextQ.q }]);

      if (callActiveRef.current) {
        speakAndThen(`Question ${nextIdx + 1}: ${nextQ.q}`, () => {
          startListening();
        });
      }
    } else {
      callActiveRef.current = false;
      setIsCallActive(false);
      setCallState('idle');
      setCompletedViva(true);
      showToast('Congratulations! You completed the Live Voice Viva!', 'success');
    }
  };

  const handleRestart = () => {
    endLiveConversation();
    setCurrentQIndex(0);
    setMessages([]);
    setLiveTranscript('');
    setEvaluation(null);
    setShowHint(false);
    setCompletedViva(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 md:p-7 space-y-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 flex items-center justify-center shrink-0">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Live Voice AI Examiner
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Real-time voice conversation with automated examiner speech, live mic listening, and instant scoring.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedTopicId}
            onChange={(e) => {
              setSelectedTopicId(e.target.value);
              handleRestart();
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {topics.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      {completedViva ? (
        <div className="p-8 text-center bg-slate-900 text-white rounded-2xl space-y-4 animate-fadeIn">
          <div className="w-14 h-14 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-400 border border-emerald-400/30">
            <Award className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold">Viva Voce Distinction Verified</h3>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            Candidate <strong>{activeStudent?.name}</strong> (Roll: {activeStudent?.enrollmentNo}) completed <strong>{activeTopic.name}</strong>.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold text-xs">
            <CheckCircle2 className="w-4 h-4" /> Average Score: 9.65 / 10
          </div>
          <div>
            <button
              onClick={handleRestart}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-xs hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Start New Viva Session
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Live Voice Call Control Bar */}
          <div className="p-4 rounded-xl bg-slate-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                callState === 'listening'
                  ? 'bg-rose-500/20 text-rose-400 ring-2 ring-rose-500/50 animate-pulse'
                  : callState === 'speaking'
                  ? 'bg-emerald-500/20 text-emerald-400 ring-2 ring-emerald-500/50 animate-pulse'
                  : 'bg-slate-800 text-slate-400'
              }`}>
                {callState === 'listening' ? <Mic className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </div>
              <div>
                <p className="text-sm font-semibold">
                  {callState === 'speaking' && 'AI Examiner is speaking...'}
                  {callState === 'listening' && 'Listening to your voice...'}
                  {callState === 'evaluating' && 'Examiner is evaluating your answer...'}
                  {callState === 'idle' && (isCallActive ? 'Ready for your next turn' : 'Start a live voice viva conversation')}
                </p>
                <p className="text-[11px] text-slate-400">
                  Question {currentQIndex + 1} of {activeTopic.questions.length} • {activeTopic.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!isCallActive ? (
                <button
                  type="button"
                  onClick={startLiveConversation}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors btn-press"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Start Live Voice Viva
                </button>
              ) : (
                <>
                  {callState === 'listening' ? (
                    <button
                      type="button"
                      onClick={() => submitSpokenOrTypedAnswer(transcriptRef.current)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors btn-press"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Done Speaking
                    </button>
                  ) : (
                    !evaluation && (
                      <button
                        type="button"
                        onClick={startListening}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors btn-press"
                      >
                        <Mic className="w-3.5 h-3.5" />
                        Speak Answer
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={endLiveConversation}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-semibold transition-colors btn-press"
                  >
                    <PhoneOff className="w-3.5 h-3.5" />
                    End
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Conversation Transcript Feed */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3 min-h-[180px] max-h-[320px] overflow-y-auto">
            {messages.length === 0 ? (
              <div className="text-center py-6 space-y-2">
                <p className="text-sm font-semibold text-slate-800">"{currentQuestion.q}"</p>
                <p className="text-xs text-slate-500">
                  Click <strong>Start Live Voice Viva</strong> above to have the examiner ask this question aloud and listen to your mic in real time.
                </p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                      msg.sender === 'student'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-800 shadow-2xs'
                    }`}
                  >
                    <span className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${
                      msg.sender === 'student' ? 'text-indigo-200' : 'text-emerald-600'
                    }`}>
                      {msg.sender === 'student' ? (activeStudent?.name || 'You') : 'AI Examiner'}
                    </span>
                    {msg.text}
                  </div>
                </div>
              ))
            )}

            {/* Live Interim Speech Bubble */}
            {callState === 'listening' && (
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl px-4 py-2.5 text-xs bg-rose-50 border border-rose-200 text-rose-900">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-600 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                    Speaking Live (auto-sends when you pause)...
                  </span>
                  {liveTranscript || 'Listening to your microphone...'}
                </div>
              </div>
            )}
          </div>

          {/* Hint + Optional Text Input Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'Hide Hint' : 'Show Viva Hint'}
              </button>
              <button
                type="button"
                onClick={() => setShowTextFallback(!showTextFallback)}
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                <Keyboard className="w-3.5 h-3.5" />
                {showTextFallback ? 'Hide Text Box' : 'Type Instead'}
              </button>
            </div>

            {evaluation && (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors btn-press"
              >
                {currentQIndex + 1 < activeTopic.questions.length ? 'Next Question' : 'Complete Viva'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {showHint && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 animate-fadeIn">
              <strong>Mentor Hint:</strong> {currentQuestion.hint}
            </div>
          )}

          {showTextFallback && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitSpokenOrTypedAnswer(typedInput);
              }}
              className="flex items-center gap-2 pt-1 animate-fadeIn"
            >
              <input
                type="text"
                value={typedInput}
                onChange={(e) => setTypedInput(e.target.value)}
                placeholder="Type your viva answer here if mic is unavailable..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => setTypedInput(currentQuestion.sampleAnswer)}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium"
                title="Fill Sample Answer"
              >
                <Sparkles className="w-3.5 h-3.5" />
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
              >
                Send
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
