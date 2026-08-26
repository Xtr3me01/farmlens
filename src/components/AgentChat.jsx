import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Volume2, Sparkles, Trash2, Leaf, ShieldAlert, ArrowLeft, MessageSquare } from 'lucide-react';
import { QUICK_SUGGESTION_PROMPTS, generateAgentResponse } from '../data/agentKnowledgeBase.js';
import { TRANSLATIONS } from '../data/translations.js';
import { generateChatResponseWithGemini, hasApiKey, getApiKey } from '../utils/geminiVision.js';

export function AgentChat({ activeSpecimen, currentLang, onBackToDiagnosis }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const [messages, setMessages] = useState(() => {
    // Initial welcome message
    const initialText = generateAgentResponse('', activeSpecimen, currentLang);
    return [
      {
        id: '1',
        sender: 'agent',
        text: initialText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  const [inputMsg, setInputMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend = null) => {
    const text = (textToSend || inputMsg).trim();
    if (!text) return;

    const userMsgObj = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsgObj];
    setMessages(updatedMessages);
    setInputMsg('');
    setIsTyping(true);

    try {
      let responseText = '';
      if (hasApiKey()) {
        const apiKey = getApiKey();
        responseText = await generateChatResponseWithGemini(updatedMessages, activeSpecimen, apiKey);
      } else {
        // Fallback to local rule-based database matching engine
        responseText = generateAgentResponse(text, activeSpecimen, currentLang);
      }

      const agentMsgObj = {
        id: Date.now().toString(),
        sender: 'agent',
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, agentMsgObj]);
    } catch (err) {
      console.error('Agent chat error:', err);
      const errorMsgObj = {
        id: Date.now().toString(),
        sender: 'agent',
        text: `⚠️ **Error:** Failed to connect to AI Agent. Please check your internet connection or configure your AI API key.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsgObj]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleAudioPlayback = (msgId, text) => {
    if (!('speechSynthesis' in window)) {
      alert('Audio playback is not supported in this browser.');
      return;
    }

    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Clean markdown symbols for speech synthesis
    const cleanText = text.replace(/[*_#~`]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    window.speechSynthesis.speak(utterance);
    setSpeakingMsgId(msgId);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'agent',
        text: generateAgentResponse('', activeSpecimen, currentLang),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div style={{ margin: '20px 0', display: 'flex', flexDirection: 'column', height: '75vh', maxHeight: '720px' }} className="glass-panel">
      
      {/* Header Bar */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        background: 'rgba(6, 78, 59, 0.4)',
        borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0'
      }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {onBackToDiagnosis && (
            <button onClick={onBackToDiagnosis} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
              <ArrowLeft size={16} />
              <span>Result</span>
            </button>
          )}

          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #059669, #047857)',
            border: '1px solid var(--primary-400)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 12px rgba(16, 185, 129, 0.4)'
          }}>
            <Bot size={24} color="#34D399" />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#FFFFFF' }}>Dr. Lens (AI Agronomist)</h3>
              <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>
                Online & Ready
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Nigerian Extension Advisory Agent
            </p>
          </div>
        </div>

        {/* Active Specimen Badge if available */}
        {activeSpecimen?.primaryPrediction && (
          <div className="badge badge-gold" style={{ fontSize: '0.72rem', padding: '4px 10px' }}>
            <Leaf size={12} />
            <span>Context: {activeSpecimen.primaryPrediction.crop} ({activeSpecimen.primaryPrediction.name})</span>
          </div>
        )}

        <button onClick={handleClearChat} className="btn-secondary" style={{ padding: '6px 10px', fontSize: '0.78rem' }} title="Reset Conversation">
          <Trash2 size={15} color="var(--text-muted)" />
        </button>

      </div>

      {/* Message Thread Body */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        background: 'rgba(9, 19, 16, 0.4)'
      }}>

        {messages.map((msg) => {
          const isAgent = msg.sender === 'agent';

          return (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                gap: '12px',
                justifyContent: isAgent ? 'flex-start' : 'flex-end',
                alignItems: 'flex-start'
              }}
            >
              {isAgent && (
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.2)',
                  border: '1px solid var(--primary-500)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Bot size={18} color="#34D399" />
                </div>
              )}

              <div style={{
                maxWidth: '82%',
                background: isAgent ? 'rgba(18, 34, 28, 0.9)' : 'linear-gradient(135deg, var(--primary-700), var(--primary-800))',
                border: `1px solid ${isAgent ? 'var(--color-border)' : 'var(--primary-400)'}`,
                borderRadius: isAgent ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                padding: '14px 18px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
                color: '#ECFDF5',
                fontSize: '0.92rem',
                lineHeight: 1.6
              }}>

                <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {msg.text}
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '8px',
                  paddingTop: '6px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)'
                }}>
                  <span>{msg.time}</span>

                  {isAgent && (
                    <button
                      onClick={() => handleAudioPlayback(msg.id, msg.text)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: speakingMsgId === msg.id ? '#FBBF24' : 'var(--primary-400)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 600
                      }}
                    >
                      <Volume2 size={14} />
                      <span>{speakingMsgId === msg.id ? 'Pause' : 'Listen'}</span>
                    </button>
                  )}
                </div>

              </div>

              {!isAgent && (
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(245, 158, 11, 0.2)',
                  border: '1px solid #FBBF24',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <User size={18} color="#FBBF24" />
                </div>
              )}

            </div>
          );
        })}

        {isTyping && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', color: 'var(--primary-400)', fontSize: '0.85rem' }}>
            <Bot size={18} />
            <span>Dr. Lens is typing advisory recommendations...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div style={{
        padding: '10px 16px',
        borderTop: '1px solid var(--color-border)',
        background: 'rgba(18, 34, 28, 0.5)',
        display: 'flex',
        gap: '8px',
        overflowX: 'auto'
      }}>
        {QUICK_SUGGESTION_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            style={{
              background: 'rgba(6, 78, 59, 0.3)',
              border: '1px solid var(--color-border)',
              borderRadius: '9999px',
              padding: '4px 12px',
              color: 'var(--text-main)',
              fontSize: '0.78rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Sparkles size={12} color="#FBBF24" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Input Box Bar */}
      <div style={{
        padding: '14px 16px',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
        background: 'rgba(9, 19, 16, 0.9)',
        borderRadius: '0 0 var(--radius-lg) var(--radius-lg)'
      }}>
        <input
          type="text"
          placeholder="Ask Dr. Lens a question (e.g. spray dosage, organic recipes, seed choices)..."
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          style={{
            flex: 1,
            background: 'rgba(18, 34, 28, 0.8)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            color: '#ECFDF5',
            fontSize: '0.92rem',
            outline: 'none',
            fontFamily: 'var(--font-body)'
          }}
        />

        <button
          onClick={() => handleSendMessage()}
          className="btn-primary"
          style={{ padding: '12px 20px', borderRadius: 'var(--radius-md)' }}
        >
          <Send size={18} />
          <span>Send</span>
        </button>
      </div>

    </div>
  );
}
