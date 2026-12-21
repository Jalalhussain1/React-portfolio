import React, { useEffect, useRef, useState } from 'react';
import {
    FaArrowRight,
    FaBriefcase,
    FaCheckCircle,
    FaCommentDots,
    FaDownload,
    FaMicrophone,
    FaPaperPlane,
    FaRedoAlt,
    FaRobot,
    FaStop,
    FaTimes,
    FaVolumeMute,
    FaVolumeUp,
} from 'react-icons/fa';
import {
    analyzeJobDescription,
    generateAssistantReply,
    portfolioProfile,
    quickPrompts,
} from '../data/portfolioKnowledge';

const INITIAL_MESSAGE = {
    id: 'welcome',
    sender: 'assistant',
    text: `Hi! I'm **Jalal's Portfolio Assistant**. Ask me anything about his **2 years of experience**, **HRMS projects**, **React / React Native / TypeScript skills**, or **how to hire him**.`,
    actions: [
        { label: 'View Projects', type: 'scroll', target: 'work' },
        { label: 'Download Resume', type: 'download', href: portfolioProfile.resumeUrl },
    ],
};

const SAMPLE_JD =
    'Looking for a Frontend Developer with 1-2 years of experience in React, TypeScript, JavaScript, Tailwind CSS, and REST APIs. Experience with React Native or Node.js is a plus.';

function getSpeechRecognition() {
    if (typeof window === 'undefined') return null;
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function stripMarkdownForSpeech(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/•/g, '')
        .replace(/\n+/g, '. ')
        .replace(/\s+/g, ' ')
        .trim();
}

function renderFormattedText(text) {
    return text.split('\n').map((line, lineIdx) => {
        const parts = line.split(/(\*\*.*?\*\*)/g);
        return (
            <React.Fragment key={lineIdx}>
                {parts.map((part, partIdx) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return (
                            <strong key={partIdx} className="text-accent font-semibold">
                                {part.slice(2, -2)}
                            </strong>
                        );
                    }
                    return <span key={partIdx}>{part}</span>;
                })}
                {lineIdx < text.split('\n').length - 1 && <br />}
            </React.Fragment>
        );
    });
}

function AiAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('chat');
    const [messages, setMessages] = useState([INITIAL_MESSAGE]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const [autoSpeak, setAutoSpeak] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [speakingMsgId, setSpeakingMsgId] = useState(null);
    const [voiceError, setVoiceError] = useState('');

    const [jdText, setJdText] = useState('');
    const [jdResult, setJdResult] = useState(null);
    const [jdError, setJdError] = useState('');

    const messagesEndRef = useRef(null);
    const replyTimerRef = useRef(null);
    const recognitionRef = useRef(null);

    const speechRecognitionSupported = Boolean(getSpeechRecognition());
    const speechSynthesisSupported =
        typeof window !== 'undefined' && 'speechSynthesis' in window;

    useEffect(() => {
        if (isOpen && activeTab === 'chat') {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isTyping, isOpen, activeTab]);

    const stopSpeaking = () => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        setSpeakingMsgId(null);
    };

    const stopListening = () => {
        if (recognitionRef.current) {
            try {
                recognitionRef.current.stop();
            } catch {
                // Ignore if recognition already stopped
            }
            recognitionRef.current = null;
        }
        setIsListening(false);
    };

    useEffect(() => {
        return () => {
            if (replyTimerRef.current) {
                clearTimeout(replyTimerRef.current);
            }
            stopListening();
            stopSpeaking();
        };
    }, []);

    const speakMessage = (text, msgId) => {
        if (!speechSynthesisSupported) return;
        window.speechSynthesis.cancel();

        const cleanText = stripMarkdownForSpeech(text);
        if (!cleanText) return;

        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'en-US';
        utterance.rate = 1;
        utterance.pitch = 1;

        utterance.onstart = () => setSpeakingMsgId(msgId);
        utterance.onend = () => setSpeakingMsgId(null);
        utterance.onerror = () => setSpeakingMsgId(null);

        window.speechSynthesis.speak(utterance);
    };

    const toggleMessageSpeech = (msg) => {
        if (speakingMsgId === msg.id) {
            stopSpeaking();
        } else {
            speakMessage(msg.text, msg.id);
        }
    };

    const handleAction = (action) => {
        if (action.type === 'scroll') {
            const element = document.getElementById(action.target);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    const sendMessage = (textToSend, { speakReply = false } = {}) => {
        const trimmed = textToSend.trim();
        if (!trimmed || isTyping) return;

        stopSpeaking();
        setVoiceError('');

        const userMsg = {
            id: `user-${Date.now()}`,
            sender: 'user',
            text: trimmed,
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        replyTimerRef.current = setTimeout(() => {
            const reply = generateAssistantReply(trimmed);
            const msgId = `bot-${Date.now()}`;
            const assistantMsg = {
                id: msgId,
                sender: 'assistant',
                text: reply.text,
                actions: reply.actions || [],
            };
            setMessages((prev) => [...prev, assistantMsg]);
            setIsTyping(false);

            if (autoSpeak || speakReply) {
                speakMessage(reply.text, msgId);
            }
        }, 320);
    };

    const toggleListening = () => {
        setVoiceError('');

        if (isListening) {
            stopListening();
            return;
        }

        const SpeechRecognitionClass = getSpeechRecognition();
        if (!SpeechRecognitionClass) {
            setVoiceError('Voice input is not supported in this browser. Try Chrome or Edge.');
            return;
        }

        stopSpeaking();

        const recognition = new SpeechRecognitionClass();
        recognition.lang = 'en-US';
        recognition.interimResults = true;
        recognition.continuous = false;

        let finalTranscript = '';
        let latestTranscript = '';

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event) => {
            let interim = '';
            for (let i = event.resultIndex; i < event.results.length; i += 1) {
                const chunk = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += `${chunk} `;
                } else {
                    interim += chunk;
                }
            }
            const combined = `${finalTranscript}${interim}`.trim();
            if (combined) {
                latestTranscript = combined;
                setInputValue(combined);
            }
        };

        recognition.onerror = (event) => {
            if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                setVoiceError('Microphone permission denied. Please allow mic access.');
            } else if (event.error === 'no-speech') {
                setVoiceError('No speech detected. Tap the mic and try again.');
            } else if (event.error !== 'aborted') {
                setVoiceError('Could not capture voice. Please try again.');
            }
            setIsListening(false);
            recognitionRef.current = null;
        };

        recognition.onend = () => {
            setIsListening(false);
            recognitionRef.current = null;
            const spokenText = (finalTranscript || latestTranscript).trim();
            if (spokenText) {
                sendMessage(spokenText, { speakReply: true });
            }
        };

        recognitionRef.current = recognition;
        try {
            recognition.start();
        } catch {
            setIsListening(false);
            recognitionRef.current = null;
            setVoiceError('Unable to start microphone right now.');
        }
    };

    const handleChatSubmit = (e) => {
        e.preventDefault();
        sendMessage(inputValue);
    };

    const handleResetChat = () => {
        if (replyTimerRef.current) {
            clearTimeout(replyTimerRef.current);
        }
        stopListening();
        stopSpeaking();
        setVoiceError('');
        setIsTyping(false);
        setMessages([INITIAL_MESSAGE]);
    };

    const handleCloseWidget = () => {
        stopListening();
        stopSpeaking();
        setIsOpen(false);
    };

    const handleTabChange = (tab) => {
        stopListening();
        stopSpeaking();
        setActiveTab(tab);
    };

    const handleAnalyzeJd = (e) => {
        e.preventDefault();
        setJdError('');
        const analysis = analyzeJobDescription(jdText);
        if (!analysis) {
            setJdError('Please paste at least a short job description (15+ characters).');
            setJdResult(null);
            return;
        }
        setJdResult(analysis);
    };

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9990]">
            {isOpen && (
                <div className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[78vh] bg-[#060913]/95 backdrop-blur-xl rounded-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden animate-fade-in-up">
                    {/* Header */}
                    <div className="px-4 py-3 bg-black/60 border-b border-accent/25 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-lg bg-accent/15 border border-accent/50 flex items-center justify-center shadow-[0_0_12px_rgb(var(--accent)/0.3)]">
                                <FaRobot className="text-accent text-lg" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-sm leading-tight">
                                    Jalal <span className="text-accent">AI Assistant</span>
                                </h3>
                                <div className="flex items-center gap-1.5 text-[11px] text-gray-300">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                    <span>Instant Portfolio Guide</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                            {activeTab === 'chat' && speechSynthesisSupported && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (autoSpeak) stopSpeaking();
                                        setAutoSpeak((prev) => !prev);
                                    }}
                                    title={autoSpeak ? 'Mute auto voice reply' : 'Enable auto voice reply'}
                                    aria-label={autoSpeak ? 'Mute auto voice reply' : 'Enable auto voice reply'}
                                    className={`p-2 rounded-lg transition-colors ${
                                        autoSpeak
                                            ? 'text-accent bg-accent/15'
                                            : 'text-gray-400 hover:text-accent hover:bg-accent/10'
                                    }`}
                                >
                                    {autoSpeak ? (
                                        <FaVolumeUp className="text-xs" />
                                    ) : (
                                        <FaVolumeMute className="text-xs" />
                                    )}
                                </button>
                            )}
                            {activeTab === 'chat' && (
                                <button
                                    type="button"
                                    onClick={handleResetChat}
                                    title="Reset conversation"
                                    aria-label="Reset conversation"
                                    className="p-2 text-gray-400 hover:text-accent rounded-lg hover:bg-accent/10 transition-colors"
                                >
                                    <FaRedoAlt className="text-xs" />
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={handleCloseWidget}
                                title="Close assistant"
                                aria-label="Close assistant"
                                className="p-2 text-gray-400 hover:text-accent rounded-lg hover:bg-accent/10 transition-colors"
                            >
                                <FaTimes className="text-sm" />
                            </button>
                        </div>
                    </div>

                    {/* Mode Tabs */}
                    <div className="grid grid-cols-2 p-1.5 bg-black/50 border-b border-accent/20 gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleTabChange('chat')}
                            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                activeTab === 'chat'
                                    ? 'bg-accent text-accentContrast shadow-[0_0_12px_rgb(var(--accent)/0.4)]'
                                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <FaCommentDots className="text-xs" />
                            <span>Ask AI</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleTabChange('match')}
                            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                activeTab === 'match'
                                    ? 'bg-accent text-accentContrast shadow-[0_0_12px_rgb(var(--accent)/0.4)]'
                                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <FaBriefcase className="text-xs" />
                            <span>Job Match</span>
                        </button>
                    </div>

                    {activeTab === 'chat' ? (
                        <>
                            {/* Messages Area */}
                            <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex flex-col ${
                                            msg.sender === 'user' ? 'items-end' : 'items-start'
                                        }`}
                                    >
                                        <div
                                            className={`max-w-[86%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                                                msg.sender === 'user'
                                                    ? 'bg-accent text-accentContrast font-medium rounded-br-sm'
                                                    : 'bg-white/5 text-gray-100 border border-accent/25 rounded-bl-sm'
                                            }`}
                                        >
                                            {renderFormattedText(msg.text)}
                                            {msg.sender === 'assistant' && speechSynthesisSupported && (
                                                <div className="mt-2 pt-1.5 border-t border-white/10 flex justify-end">
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleMessageSpeech(msg)}
                                                        className="inline-flex items-center gap-1 text-[10px] text-accent hover:text-white transition-colors"
                                                        title={
                                                            speakingMsgId === msg.id
                                                                ? 'Stop speaking'
                                                                : 'Listen to reply'
                                                        }
                                                    >
                                                        {speakingMsgId === msg.id ? (
                                                            <>
                                                                <FaStop className="text-[9px]" />
                                                                <span>Stop</span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <FaVolumeUp className="text-[10px]" />
                                                                <span>Listen</span>
                                                            </>
                                                        )}
                                                    </button>
                                                </div>
                                            )}
                                        </div>

                                        {msg.sender === 'assistant' && msg.actions?.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                                                {msg.actions.map((action, idx) =>
                                                    action.type === 'download' ? (
                                                        <a
                                                            key={idx}
                                                            href={action.href}
                                                            download={portfolioProfile.resumeFileName}
                                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-accent/15 text-accent border border-accent/40 hover:bg-accent hover:text-accentContrast transition-colors"
                                                        >
                                                            <FaDownload className="text-[10px]" />
                                                            <span>{action.label}</span>
                                                        </a>
                                                    ) : (
                                                        <button
                                                            key={idx}
                                                            type="button"
                                                            onClick={() => handleAction(action)}
                                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-accent/15 text-accent border border-accent/40 hover:bg-accent hover:text-accentContrast transition-colors"
                                                        >
                                                            <span>{action.label}</span>
                                                            <FaArrowRight className="text-[10px]" />
                                                        </button>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {isTyping && (
                                    <div className="flex items-start">
                                        <div className="bg-white/5 border border-accent/25 rounded-xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce"></span>
                                            <span
                                                className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce"
                                                style={{ animationDelay: '0.15s' }}
                                            ></span>
                                            <span
                                                className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce"
                                                style={{ animationDelay: '0.3s' }}
                                            ></span>
                                        </div>
                                    </div>
                                )}

                                <div ref={messagesEndRef} />
                            </div>

                            {/* Quick Prompts */}
                            <div className="px-3 py-2 border-t border-accent/15 bg-black/40 flex gap-1.5 overflow-x-auto">
                                {quickPrompts.map((item) => (
                                    <button
                                        key={item.label}
                                        type="button"
                                        onClick={() => sendMessage(item.query)}
                                        className="flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium text-accent border border-accent/30 bg-accent/5 hover:bg-accent/20 hover:border-accent transition-colors"
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>

                            {/* Voice Status / Error */}
                            {(isListening || voiceError) && (
                                <div className="px-3 py-1.5 bg-black/70 border-t border-accent/20 flex items-center justify-between text-[11px]">
                                    {isListening ? (
                                        <span className="text-accent flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                                            Listening... speak your question
                                        </span>
                                    ) : (
                                        <span className="text-amber-300">{voiceError}</span>
                                    )}
                                </div>
                            )}

                            {/* Input Bar */}
                            <form
                                onSubmit={handleChatSubmit}
                                className="p-3 bg-black/60 border-t border-accent/25 flex items-center gap-2"
                            >
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder={
                                        isListening
                                            ? 'Listening...'
                                            : 'Ask or tap mic to speak...'
                                    }
                                    className="flex-1 min-w-0 bg-white/5 border border-accent/30 focus:border-accent rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={toggleListening}
                                    disabled={isTyping}
                                    title={
                                        !speechRecognitionSupported
                                            ? 'Voice input unsupported in this browser'
                                            : isListening
                                                ? 'Stop listening'
                                                : 'Ask by voice'
                                    }
                                    aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                                    className={`p-2.5 rounded-lg border transition-all ${
                                        isListening
                                            ? 'bg-red-500/20 text-red-400 border-red-400 animate-pulse shadow-[0_0_12px_rgba(248,113,113,0.4)]'
                                            : 'bg-white/5 text-accent border-accent/30 hover:border-accent hover:bg-accent/10'
                                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                                >
                                    {isListening ? (
                                        <FaStop className="text-xs sm:text-sm" />
                                    ) : (
                                        <FaMicrophone className="text-xs sm:text-sm" />
                                    )}
                                </button>
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isTyping}
                                    aria-label="Send message"
                                    className="p-2.5 rounded-lg bg-accent text-accentContrast hover:bg-accent/85 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-[0_0_12px_rgb(var(--accent)/0.35)]"
                                >
                                    <FaPaperPlane className="text-xs sm:text-sm" />
                                </button>
                            </form>
                        </>
                    ) : (
                        /* Job Match Tab */
                        <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                            <form onSubmit={handleAnalyzeJd} className="space-y-2.5">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-semibold text-white">
                                        Paste Job Description
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setJdText(SAMPLE_JD);
                                            setJdError('');
                                        }}
                                        className="text-[11px] text-accent hover:underline"
                                    >
                                        Use Sample JD
                                    </button>
                                </div>
                                <textarea
                                    rows="4"
                                    value={jdText}
                                    onChange={(e) => setJdText(e.target.value)}
                                    placeholder="Paste role requirements (e.g. React, TypeScript, React Native, REST APIs)..."
                                    className="w-full bg-white/5 border border-accent/30 focus:border-accent rounded-lg p-2.5 text-xs text-white placeholder-gray-400 focus:outline-none resize-none"
                                />
                                {jdError && <p className="text-xs text-red-400">{jdError}</p>}
                                <button
                                    type="submit"
                                    className="w-full py-2 rounded-lg bg-accent text-accentContrast text-xs font-bold hover:bg-accent/85 transition-colors shadow-[0_0_12px_rgb(var(--accent)/0.35)]"
                                >
                                    Analyze Compatibility
                                </button>
                            </form>

                            {jdResult && (
                                <div className="bg-white/5 border border-accent/30 rounded-xl p-3 space-y-3">
                                    <div>
                                        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                                            <span className="text-white">Role Match Score</span>
                                            <span className="text-accent text-sm font-bold">
                                                {jdResult.matchScore}%
                                            </span>
                                        </div>
                                        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-accent rounded-full transition-all duration-500"
                                                style={{ width: `${jdResult.matchScore}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-[11px] text-gray-300 mt-1.5">
                                            {jdResult.experienceMatch}
                                        </p>
                                    </div>

                                    {jdResult.matchedSkills.length > 0 && (
                                        <div>
                                            <h4 className="text-[11px] font-semibold text-accent mb-1.5">
                                                Matched Skills
                                            </h4>
                                            <div className="flex flex-wrap gap-1.5">
                                                {jdResult.matchedSkills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] bg-accent/15 text-white border border-accent/40"
                                                    >
                                                        <FaCheckCircle className="text-accent text-[9px]" />
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {jdResult.learningMatches.length > 0 && (
                                        <div>
                                            <h4 className="text-[11px] font-semibold text-gray-300 mb-1">
                                                Currently Expanding Into
                                            </h4>
                                            <p className="text-[11px] text-gray-300">
                                                {jdResult.learningMatches.join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    {jdResult.missingKeywords.length > 0 && (
                                        <div>
                                            <h4 className="text-[11px] font-semibold text-amber-300 mb-1">
                                                Not Listed in Portfolio
                                            </h4>
                                            <p className="text-[11px] text-gray-300">
                                                {jdResult.missingKeywords.join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    <div>
                                        <h4 className="text-[11px] font-semibold text-accent mb-1">
                                            Relevant Projects
                                        </h4>
                                        <ul className="text-[11px] text-gray-200 space-y-0.5 list-disc list-inside">
                                            {jdResult.relevantProjects.map((title) => (
                                                <li key={title}>{title}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleAction({ type: 'scroll', target: 'contact' })}
                                        className="w-full py-1.5 rounded-lg border border-accent/50 text-accent text-xs font-semibold hover:bg-accent/10 transition-colors"
                                    >
                                        Contact Jalal for This Role
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Floating Toggle Button */}
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={isOpen ? 'Close AI Assistant' : 'Open AI Assistant'}
                    className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0b1120]/95 backdrop-blur-md text-white border border-accent/60 shadow-[0_8px_28px_-6px_rgb(var(--accent)/0.45)] hover:border-accent hover:shadow-[0_12px_34px_-6px_rgb(var(--accent)/0.65)] hover:-translate-y-0.5 transition-all duration-200"
                >
                    {isOpen ? (
                        <FaTimes className="text-accent text-lg" />
                    ) : (
                        <>
                            <FaRobot className="text-accent text-xl group-hover:rotate-12 transition-transform duration-300" />
                            <span className="text-xs sm:text-sm font-semibold text-white">
                                Ask <span className="text-accent">AI</span>
                            </span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}

export default AiAssistant;

