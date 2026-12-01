import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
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
  Keyboard,
  SkipForward,
  KeyRound
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function StudentVivaSimulator() {
  const { showToast, authenticatedSessions, students } = useApp();
  const activeStudent = authenticatedSessions?.student || students[0];

  const topics = [
    {
      id: 'dbms',
      name: 'DBMS: Normalization & Transactions',
      questions: [
        {
          q: 'Explain the difference between 3NF and BCNF. What specific anomaly does BCNF prevent that 3NF does not?',
          hint: 'In BCNF, every determinant must be a super key, whereas 3NF allows prime attributes on the right-hand side.',
          sampleAnswer: 'In 3NF, for every functional dependency X -> Y, either X is a super key or Y is a prime attribute. BCNF is stricter: X must strictly be a super key. BCNF eliminates anomalies where overlapping candidate keys exist.',
          modelAnswer: 'BCNF is stricter than 3NF. While 3NF permits X -> A if A is a prime attribute, BCNF strictly mandates that X must be a super key for every non-trivial dependency, eliminating redundancy from overlapping candidate keys.',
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
          q: 'What is Write-Ahead Logging in database transactions and how does it guarantee Durability?',
          hint: 'Log records must be flushed to non-volatile disk before dirty data pages are written.',
          sampleAnswer: 'Write-Ahead Logging ensures that log records representing changes are written to permanent disk storage before the actual dirty database data pages are written, guaranteeing durability and crash recovery.',
          modelAnswer: 'Write-Ahead Logging (WAL) guarantees ACID Durability and Atomicity by recording every page modification in non-volatile log storage before flushing dirty pages to disk, enabling REDO/UNDO crash recovery.',
          keyConcepts: [
            { label: 'Write-Ahead Log', terms: ['wal', 'write-ahead', 'write ahead', 'log record', 'logging'] },
            { label: 'Log Flushed Before Data Page', terms: ['before', 'dirty', 'page', 'flush'] },
            { label: 'Non-Volatile / Permanent Disk', terms: ['disk', 'permanent', 'non-volatile', 'storage'] },
            { label: 'ACID Durability / Atomicity', terms: ['durability', 'durable', 'atomicity', 'acid'] },
            { label: 'Crash Recovery / REDO-UNDO', terms: ['crash', 'recovery', 'redo', 'undo', 'aries'] }
          ],
          idealScore: 9.8
        },
        {
          q: 'What is the difference between clustered and non-clustered indexes in SQL?',
          hint: 'Think about physical row ordering on disk versus a separate lookup structure pointing to rows.',
          sampleAnswer: 'A clustered index sorts and stores the actual data rows in the table based on key values, so a table can have only one. A non-clustered index stores a separate structure with pointers to the physical data rows.',
          modelAnswer: 'A clustered index defines the physical sort order of data rows in a table (only one per table), whereas a non-clustered index maintains a separate B-tree structure containing key values and row pointers.',
          keyConcepts: [
            { label: 'Physical Sort Order', terms: ['physical', 'order', 'sort', 'actual data'] },
            { label: 'One Clustered Per Table', terms: ['only one', 'one clustered', 'single'] },
            { label: 'Separate Structure / Pointers', terms: ['separate', 'pointer', 'reference', 'lookup'] },
            { label: 'B-Tree / Key Lookup', terms: ['b-tree', 'btree', 'key', 'index'] }
          ],
          idealScore: 9.4
        }
      ]
    },
    {
      id: 'cpp',
      name: 'C++ & OOP: Polymorphism & Memory',
      questions: [
        {
          q: 'How do vptr and vtable work internally to achieve runtime polymorphism in C++?',
          hint: 'Each polymorphic class has a static vtable of function pointers, and each object holds a hidden _vptr.',
          sampleAnswer: 'The compiler creates a vtable containing pointers to virtual functions for each class with virtual methods. Every object contains a hidden vptr pointer that points to this table, enabling dynamic dispatch at runtime.',
          modelAnswer: 'The compiler generates a static vtable of virtual function pointers per class and embeds a hidden _vptr in each object instance. Calls through a base pointer dereference _vptr to invoke the derived override at runtime.',
          keyConcepts: [
            { label: 'vtable (Function Pointer Table)', terms: ['vtable', 'virtual table', 'table', 'function pointer'] },
            { label: 'vptr (Hidden Object Pointer)', terms: ['vptr', '_vptr', 'virtual pointer', 'hidden'] },
            { label: 'Virtual Functions', terms: ['virtual', 'override', 'derived', 'base'] },
            { label: 'Runtime / Dynamic Dispatch', terms: ['runtime', 'run-time', 'dynamic', 'dispatch', 'polymorphism'] }
          ],
          idealScore: 9.6
        },
        {
          q: 'Why should a base class destructor be declared virtual in C++?',
          hint: 'Consider what happens when deleting a derived object through a base class pointer.',
          sampleAnswer: 'If a derived class object is deleted through a base class pointer without a virtual destructor, only the base destructor runs, causing a memory leak. Making it virtual ensures the derived destructor runs first.',
          modelAnswer: 'Declaring the base destructor virtual ensures proper polymorphic cleanup: deleting a derived object via a base pointer invokes the derived destructor before the base destructor, preventing resource and memory leaks.',
          keyConcepts: [
            { label: 'Base Pointer Deletion', terms: ['base pointer', 'base class pointer', 'delete'] },
            { label: 'Derived Destructor Invocation', terms: ['derived destructor', 'derived', 'cleanup'] },
            { label: 'Memory / Resource Leak Prevention', terms: ['leak', 'memory', 'resource', 'undefined'] },
            { label: 'Virtual Keyword', terms: ['virtual', 'polymorphic'] }
          ],
          idealScore: 9.5
        }
      ]
    },
    {
      id: 'os',
      name: 'Operating Systems & Computer Networks',
      questions: [
        {
          q: 'What are the four Coffman conditions required for a deadlock to occur in an Operating System?',
          hint: 'Think about Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
          sampleAnswer: 'The four necessary conditions for deadlock are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Breaking any one prevents deadlock.',
          modelAnswer: 'Deadlock occurs only when four Coffman conditions hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
          keyConcepts: [
            { label: 'Mutual Exclusion', terms: ['mutual exclusion', 'exclusive'] },
            { label: 'Hold and Wait', terms: ['hold and wait', 'hold & wait'] },
            { label: 'No Preemption', terms: ['no preemption', 'non-preemptive', 'preemption'] },
            { label: 'Circular Wait', terms: ['circular wait', 'cycle'] }
          ],
          idealScore: 9.6
        },
        {
          q: 'Explain how the TCP 3-way handshake establishes a reliable connection.',
          hint: 'Recall the three control flags exchanged: SYN, SYN-ACK, and ACK.',
          sampleAnswer: 'First the client sends a SYN packet with a sequence number. The server replies with SYN-ACK acknowledging it. Finally, the client sends an ACK packet, establishing the full-duplex TCP connection.',
          modelAnswer: 'The TCP 3-way handshake synchronizes sequence numbers via three steps: Client sends SYN, Server responds with SYN-ACK, and Client confirms with ACK before data transfer begins.',
          keyConcepts: [
            { label: 'SYN (Client Request)', terms: ['syn', 'synchronize'] },
            { label: 'SYN-ACK (Server Reply)', terms: ['syn-ack', 'syn ack', 'acknowledge'] },
            { label: 'ACK (Client Confirmation)', terms: ['ack', 'final ack'] },
            { label: 'Sequence Numbers / Reliable Connection', terms: ['sequence', 'reliable', 'connection', 'handshake'] }
          ],
          idealScore: 9.5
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
  const [scoresHistory, setScoresHistory] = useState([]);
  const [completedViva, setCompletedViva] = useState(false);
  const [geminiKey, setGeminiKey] = useState(() => localStorage.getItem('campus_one_gemini_key') || '');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [tempKey, setTempKey] = useState('');

  const recognitionRef = useRef(null);
  const transcriptRef = useRef('');
  const callActiveRef = useRef(false);
  const callStateRef = useRef('idle');
  const silenceTimerRef = useRef(null);
  const chatEndRef = useRef(null);

  const activeTopic = topics.find(t => t.id === selectedTopicId) || topics[0];
  const currentQuestion = activeTopic.questions[currentQIndex] || activeTopic.questions[0];

  useEffect(() => {
    callStateRef.current = callState;
  }, [callState]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, liveTranscript]);

  useEffect(() => {
    return () => {
      callActiveRef.current = false;
      stopRecognition();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const pickBestVoice = () => {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find(v => v.lang.includes('en-IN') && v.name.toLowerCase().includes('natural')) ||
      voices.find(v => v.lang.includes('en-IN')) ||
      voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('google')) ||
      voices.find(v => v.lang.startsWith('en')) ||
      null
    );
  };

  const stopRecognition = () => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.onend = null; recognitionRef.current.stop(); } catch (_) {}
      recognitionRef.current = null;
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
    const preferredVoice = pickBestVoice();
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.lang = 'en-IN';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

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

  const interruptAndListen = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    startListening();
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

        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

        if (combined.length > 0) {
          silenceTimerRef.current = setTimeout(() => {
            if (callActiveRef.current && transcriptRef.current.trim()) {
              handleVoiceOrTextTurn(transcriptRef.current);
            }
          }, 1700);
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
        // Keep listening seamlessly if Chrome stops recognition while still in listening mode
        if (callActiveRef.current && callStateRef.current === 'listening' && !transcriptRef.current.trim()) {
          try { recognition.start(); } catch (_) {}
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (_) {
      setCallState('idle');
      setShowTextFallback(true);
    }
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
      feedback = `That didn't cover the core concepts for this question. Expected: ${missing.slice(0, 3).join(', ')}. Model answer: ${question.modelAnswer}`;
    } else if (conceptRatio < 0.6) {
      feedback = `Partially right — you mentioned ${matched.join(', ')}, but missed ${missing.join(', ')}.`;
    } else if (missing.length > 0) {
      feedback = `Good answer! You covered ${matched.join(', ')}. Adding ${missing.join(', ')} would make it complete.`;
    } else {
      feedback = `Spot on! You clearly explained all key concepts (${matched.join(', ')}).`;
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

  const handleVoiceOrTextTurn = async (rawText) => {
    const clean = (rawText || '').trim();
    if (!clean) return;

    stopRecognition();
    setLiveTranscript('');
    setTypedInput('');
    const lower = clean.toLowerCase();

    // Natural conversational voice commands (handles full sentences like "can you repeat this question?")
    if (/^(stop|end viva|end call|quit|exit|bye|band karo)$/i.test(lower) || /\b(end the viva|stop the viva|stop call)\b/i.test(lower)) {
      setMessages(prev => [...prev, { sender: 'student', text: clean }]);
      endLiveConversation();
      return;
    }

    if (/\b(repeat|say again|say that again|pardon|didn't hear|did not hear|come again|dobara)\b/i.test(lower)) {
      setMessages(prev => [
        ...prev,
        { sender: 'student', text: clean },
        { sender: 'examiner', text: `Of course! Here is the question again: ${currentQuestion.q}` }
      ]);
      if (callActiveRef.current) {
        speakAndThen(`Of course! Here is the question again: ${currentQuestion.q}`, () => startListening());
      }
      return;
    }

    if (/\b(hint|clue|don't know|do not know|no idea|not sure|help me)\b/i.test(lower)) {
      setShowHint(true);
      setMessages(prev => [
        ...prev,
        { sender: 'student', text: clean },
        { sender: 'examiner', text: `Here is a hint: ${currentQuestion.hint}` }
      ]);
      if (callActiveRef.current) {
        speakAndThen(`Here is a quick hint: ${currentQuestion.hint}. Now go ahead with your answer.`, () => startListening());
      }
      return;
    }

    if (/\b(next question|skip|another question|move on|agla)\b/i.test(lower) || (evaluation && /\b(next|continue|yes|ready)\b/i.test(lower))) {
      setMessages(prev => [...prev, { sender: 'student', text: clean }]);
      handleNextQuestion();
      return;
    }

    if (/^(hi|hello|hey|yes|yeah|ok|okay|ready|haan|ji)$/i.test(lower)) {
      setMessages(prev => [
        ...prev,
        { sender: 'student', text: clean },
        { sender: 'examiner', text: `I'm listening! Go ahead and answer: ${currentQuestion.q}` }
      ]);
      if (callActiveRef.current) {
        speakAndThen(`I'm listening. Whenever you're ready, go ahead with your answer.`, () => startListening());
      }
      return;
    }

    // Standard Viva Answer Evaluation (Uses Gemini 3.8 Flash if API Key is connected, else local engine)
    setMessages(prev => [...prev, { sender: 'student', text: clean }]);
    setCallState('evaluating');

    if (geminiKey.trim()) {
      try {
        const prompt = `You are a live, conversational University Viva Voce Examiner.
Current Topic: ${activeTopic.name}
Current Question: "${currentQuestion.q}"
Model Answer Reference: "${currentQuestion.modelAnswer}"
Student just said: "${clean}"

If the student is asking a conversational question (e.g., asking to repeat, clarify a term, or asking for a hint), set "action": "chat" and reply naturally WITHOUT grading.
If the student is answering the viva question, set "action": "evaluate", grade strictly and accurately from 0 to 10 based on how well their answer matches the actual question, and return JSON ONLY:
{"action":"evaluate"|"chat","reply":"concise spoken examiner response (max 2 sentences)","score":number,"accuracy":"XX% Technical Accuracy","matched":["concept1"],"missing":["concept2"]}`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(geminiKey.trim())}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: 'application/json', temperature: 0.3 }
            })
          }
        );

        if (res.ok) {
          const data = await res.json();
          const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
          const parsed = JSON.parse(rawJson);

          if (parsed.action === 'chat') {
            const chatReply = parsed.reply || currentQuestion.q;
            setMessages(prev => [...prev, { sender: 'examiner', text: chatReply }]);
            if (callActiveRef.current) {
              speakAndThen(chatReply, () => startListening());
            } else {
              setCallState('idle');
            }
            return;
          }

          const gScore = Number(parsed.score ?? 0);
          const gAcc = parsed.accuracy || `${Math.round(gScore * 10)}% Technical Accuracy`;
          const gMatched = Array.isArray(parsed.matched) ? parsed.matched : [];
          const gMissing = Array.isArray(parsed.missing) ? parsed.missing : [];
          const gReply = parsed.reply || 'Evaluated by Gemini Examiner.';

          setEvaluation({
            score: gScore,
            accuracy: gAcc,
            matched: gMatched,
            missing: gMissing,
            feedback: gReply,
            modelAnswer: currentQuestion.modelAnswer
          });
          setScoresHistory(prev => [...prev, gScore]);
          setMessages(prev => [
            ...prev,
            {
              sender: 'examiner',
              text: `Score: ${gScore}/10 (${gAcc}). ${gReply}`,
              matched: gMatched,
              missing: gMissing
            }
          ]);

          const hasMore = currentQIndex + 1 < activeTopic.questions.length;
          if (callActiveRef.current) {
            speakAndThen(`You scored ${gScore} out of 10. ${gReply} ${hasMore ? 'Say next question to continue.' : ''}`, () => {
              if (hasMore) startListening();
              else setCallState('idle');
            });
          } else {
            setCallState('idle');
          }
          return;
        }
      } catch (_) {
        // Fallback smoothly to local concept evaluator
      }
    }

    setTimeout(() => {
      const result = evaluateVivaAnswer(clean, currentQuestion);
      setEvaluation(result);
      setScoresHistory(prev => [...prev, result.score]);

      setMessages(prev => [
        ...prev,
        {
          sender: 'examiner',
          text: `Score: ${result.score}/10 (${result.accuracy}). ${result.feedback}`,
          matched: result.matched,
          missing: result.missing
        }
      ]);

      const hasMore = currentQIndex + 1 < activeTopic.questions.length;
      if (callActiveRef.current) {
        const spokenSummary =
          result.matched.length === 0
            ? `That seems off-topic, you scored ${result.score} out of 10. Focus on ${result.missing.slice(0, 2).join(' and ')}. ${hasMore ? 'Say next question when ready, or try again.' : ''}`
            : `You scored ${result.score} out of 10. ${result.feedback} ${hasMore ? 'Say next question to continue.' : 'That completes this topic!'}`;
        speakAndThen(spokenSummary, () => {
          if (hasMore) {
            startListening();
          } else {
            setCallState('idle');
          }
        });
      } else {
        setCallState('idle');
      }
    }, 650);
  };

  const startLiveConversation = () => {
    callActiveRef.current = true;
    setIsCallActive(true);
    setEvaluation(null);
    setCompletedViva(false);
    setShowHint(false);

    const firstName = activeStudent?.name?.split(' ')[0] || 'there';
    const intro = `Hi ${firstName}! I'm your AI Viva Examiner for ${activeTopic.name}. Question ${currentQIndex + 1}: ${currentQuestion.q}`;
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

  const handleNextQuestion = () => {
    stopRecognition();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    if (currentQIndex + 1 < activeTopic.questions.length) {
      const nextIdx = currentQIndex + 1;
      const nextQ = activeTopic.questions[nextIdx];
      setCurrentQIndex(nextIdx);
      setEvaluation(null);
      setShowHint(false);
      setMessages(prev => [...prev, { sender: 'examiner', text: `Question ${nextIdx + 1}: ${nextQ.q}` }]);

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
    setScoresHistory([]);
    setShowHint(false);
    setCompletedViva(false);
  };

  const avgScore = scoresHistory.length > 0
    ? (scoresHistory.reduce((a, b) => a + b, 0) / scoresHistory.length).toFixed(1)
    : '0.0';

  return (
    <div className="v22-card p-6 md:p-7 space-y-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D8F3E5] text-[#0E2821] flex items-center justify-center shrink-0">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[#0E2821]">
              Live Voice AI Examiner
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Natural two-way voice viva — ask for hints, repeat questions, or say &quot;next question&quot; hands-free.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setTempKey(geminiKey);
              setShowKeyInput(!showKeyInput);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
              geminiKey
                ? 'bg-[#D8F3E5] border-[#34A87C]/40 text-[#0E2821]'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
            title="Connect your Gemini API Key for live Gemini 3.8 Flash responses"
          >
            <KeyRound className="w-3.5 h-3.5" />
            {geminiKey ? 'Gemini Connected' : 'Connect Gemini'}
          </button>
          <select
            value={selectedTopicId}
            onChange={(e) => {
              setSelectedTopicId(e.target.value);
              handleRestart();
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#0E2821] bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#34A87C]"
          >
            {topics.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      {showKeyInput && (
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center gap-2 animate-fadeIn">
          <input
            type="password"
            value={tempKey}
            onChange={(e) => setTempKey(e.target.value)}
            placeholder="Paste your Gemini API Key (stored locally in browser only)..."
            className="flex-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#34A87C]"
          />
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                localStorage.setItem('campus_one_gemini_key', tempKey.trim());
                setGeminiKey(tempKey.trim());
                setShowKeyInput(false);
                showToast(tempKey.trim() ? 'Gemini 3.8 Flash connected!' : 'Gemini key cleared.', 'success');
              }}
              className="px-3.5 py-2 rounded-lg bg-[#0E2821] text-white text-xs font-semibold"
            >
              Save Key
            </button>
            {geminiKey && (
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem('campus_one_gemini_key');
                  setGeminiKey('');
                  setTempKey('');
                  setShowKeyInput(false);
                  showToast('Switched back to built-in Viva engine.', 'info');
                }}
                className="px-3 py-2 rounded-lg bg-rose-50 text-rose-600 text-xs font-semibold"
              >
                Disconnect
              </button>
            )}
          </div>
        </div>
      )}

      {completedViva ? (
        <div className="p-8 text-center bg-[#0E2821] text-white rounded-2xl space-y-4 animate-fadeIn">
          <div className="w-14 h-14 bg-[#34A87C]/20 rounded-full flex items-center justify-center mx-auto text-[#8BE0BA] border border-[#8BE0BA]/30">
            <Award className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold">Viva Voce Completed</h3>
          <p className="text-xs text-emerald-100/80 max-w-md mx-auto">
            Candidate <strong>{activeStudent?.name}</strong> (Roll: {activeStudent?.enrollmentNo}) completed <strong>{activeTopic.name}</strong>.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#34A87C]/25 text-[#8BE0BA] border border-[#8BE0BA]/30 font-semibold text-xs tabular-nums">
            <CheckCircle2 className="w-4 h-4" /> Average Viva Score: {avgScore} / 10
          </div>
          <div>
            <button
              onClick={handleRestart}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F29F74] text-[#0E2821] font-bold text-xs hover:bg-[#E58D4E] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Start New Viva Session
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Live Voice Call Control Bar */}
          <div className="p-4 rounded-2xl bg-[#0E2821] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all ${
                callState === 'listening'
                  ? 'bg-rose-500/25 text-rose-300 ring-2 ring-rose-400 animate-pulse'
                  : callState === 'speaking'
                  ? 'bg-[#34A87C]/25 text-[#8BE0BA] ring-2 ring-[#8BE0BA] animate-pulse'
                  : 'bg-white/10 text-emerald-100/60'
              }`}>
                {callState === 'listening' ? <Mic className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </div>
              <div>
                <p className="text-sm font-semibold">
                  {callState === 'speaking' && 'Examiner is speaking...'}
                  {callState === 'listening' && 'Listening to you (auto-sends on pause)...'}
                  {callState === 'evaluating' && 'Assessing your concepts...'}
                  {callState === 'idle' && (isCallActive ? 'Ready — speak or tap Next Question' : 'Start a live two-way voice viva')}
                </p>
                <p className="text-[11px] text-emerald-100/70">
                  Question {currentQIndex + 1} of {activeTopic.questions.length} • Voice commands: &quot;hint&quot;, &quot;repeat&quot;, &quot;next question&quot;, &quot;stop&quot;
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!isCallActive ? (
                <button
                  type="button"
                  onClick={startLiveConversation}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F29F74] hover:bg-[#E58D4E] text-[#0E2821] text-xs font-bold transition-colors btn-press"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Start Live Voice Viva
                </button>
              ) : (
                <>
                  {callState === 'speaking' && (
                    <button
                      type="button"
                      onClick={interruptAndListen}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#34A87C] hover:bg-[#2B916A] text-white text-xs font-semibold transition-colors btn-press"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      Interrupt & Speak
                    </button>
                  )}
                  {callState === 'listening' && (
                    <button
                      type="button"
                      onClick={() => handleVoiceOrTextTurn(transcriptRef.current)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#34A87C] hover:bg-[#2B916A] text-white text-xs font-semibold transition-colors btn-press"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send Now
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors btn-press"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    Next
                  </button>
                  <button
                    type="button"
                    onClick={endLiveConversation}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors btn-press"
                  >
                    <PhoneOff className="w-3.5 h-3.5" />
                    End
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Conversation Transcript Feed */}
          <div className="rounded-2xl border border-slate-200 bg-[#F4F6F5] p-4 space-y-3 min-h-[200px] max-h-[340px] overflow-y-auto">
            {messages.length === 0 ? (
              <div className="text-center py-8 space-y-2">
                <p className="text-sm font-bold text-[#0E2821]">&quot;{currentQuestion.q}&quot;</p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Click <strong>Start Live Voice Viva</strong> for a natural spoken conversation. After you answer, just pause for 1.7s to auto-send.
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
                        ? 'bg-[#0E2821] text-white'
                        : 'bg-white border border-slate-200 text-slate-800 shadow-2xs'
                    }`}
                  >
                    <span className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${
                      msg.sender === 'student' ? 'text-[#8BE0BA]' : 'text-[#34A87C]'
                    }`}>
                      {msg.sender === 'student' ? (activeStudent?.name || 'You') : 'AI Examiner'}
                    </span>
                    <p>{msg.text}</p>
                    {(msg.matched?.length > 0 || msg.missing?.length > 0) && (
                      <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t border-slate-100">
                        {msg.matched?.map((m, i) => (
                          <span key={`m-${i}`} className="px-2 py-0.5 rounded-full bg-[#D8F3E5] text-[#0E2821] text-[10px] font-semibold">
                            ✓ {m}
                          </span>
                        ))}
                        {msg.missing?.map((m, i) => (
                          <span key={`x-${i}`} className="px-2 py-0.5 rounded-full bg-[#FDE4D3] text-[#0E2821] text-[10px] font-semibold">
                            Missed: {m}
                          </span>
                        ))}
                      </div>
                    )}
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
                    Speaking Live (auto-sends on pause)...
                  </span>
                  {liveTranscript || 'Listening to your microphone...'}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Hint + Optional Text Input Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#0E2821] transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'Hide Hint' : 'Show Viva Hint'}
              </button>
              <button
                type="button"
                onClick={() => setShowTextFallback(!showTextFallback)}
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#0E2821] transition-colors"
              >
                <Keyboard className="w-3.5 h-3.5" />
                {showTextFallback ? 'Hide Text Box' : 'Type Instead'}
              </button>
            </div>

            {evaluation && (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0E2821] hover:bg-[#14362D] text-white font-semibold text-xs transition-colors btn-press"
              >
                {currentQIndex + 1 < activeTopic.questions.length ? 'Next Question' : 'Complete Viva'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {showHint && (
            <div className="p-3 rounded-xl bg-[#FDE4D3]/60 border border-[#F29F74]/50 text-xs text-[#0E2821] animate-fadeIn">
              <strong>Mentor Hint:</strong> {currentQuestion.hint}
            </div>
          )}

          {showTextFallback && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleVoiceOrTextTurn(typedInput);
              }}
              className="flex items-center gap-2 pt-1 animate-fadeIn"
            >
              <input
                type="text"
                value={typedInput}
                onChange={(e) => setTypedInput(e.target.value)}
                placeholder="Type your viva answer here if mic is unavailable..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#34A87C]"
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
                className="px-4 py-2 rounded-xl bg-[#0E2821] hover:bg-[#14362D] text-white text-xs font-semibold"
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
