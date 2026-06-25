import React, { useState, useEffect, useRef } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Minus,
  Bot,
  User,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { getAIResponse } from './chatbotResponses';
import './ChatBot.css';

// Suggested quick questions
const SUGGESTIONS = [
  '🔍 How do I find teammates?',
  '📁 How do I add a project?',
  '🏆 Show me hackathons',
  '🔗 How do connections work?',
  '👤 How do I update my profile?',
];

// Parse **bold** markdown to JSX
function parseMarkdown(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

// Render message text with line breaks + bold
function MessageText({ text }) {
  return (
    <span>
      {text.split('\n').map((line, i) => (
        <React.Fragment key={i}>
          {parseMarkdown(line)}
          {i < text.split('\n').length - 1 && <br />}
        </React.Fragment>
      ))}
    </span>
  );
}

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'bot',
      text: "👋 Hi! I'm **DevBot**, your AI assistant for DevCruise!\n\nI can help you with projects, hackathons, finding teammates, and more.\n\nType **help** to see everything I can do! 😊",
      time: new Date(),
    },
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open, minimized]);

  const formatTime = (date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const sendMessage = (text) => {
    const msgText = text || input.trim();
    if (!msgText) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: msgText,
      time: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking delay (600ms–1200ms)
    const delay = 600 + Math.random() * 600;
    setTimeout(() => {
      const botReply = getAIResponse(msgText);
      const botMsg = {
        id: Date.now() + 1,
        role: 'bot',
        text: botReply,
        time: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, delay);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        role: 'bot',
        text: "🗑️ Chat cleared! How can I help you? Type **help** to see what I can do.",
        time: new Date(),
      },
    ]);
  };

  return (
    <>
      {/* ── Floating Trigger Button ── */}
      <button
        className={`chatbot-fab ${open ? 'chatbot-fab--open' : ''}`}
        onClick={() => { setOpen(!open); setMinimized(false); }}
        title="Chat with DevBot"
      >
        {open ? <X size={22} /> : <MessageCircle size={24} />}
        {!open && <span className="fab-pulse" />}
      </button>

      {/* ── Chat Window ── */}
      {open && (
        <div className={`chatbot-window ${minimized ? 'chatbot-window--minimized' : ''}`}>

          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <div className="bot-avatar">
                <Bot size={18} />
              </div>
              <div>
                <p className="bot-name">DevBot</p>
                <p className="bot-status">
                  <span className="status-dot" />
                  AI Assistant · Always online
                </p>
              </div>
            </div>
            <div className="chatbot-header-actions">
              <button className="header-btn" title="Clear chat" onClick={clearChat}>
                <Trash2 size={15} />
              </button>
              <button
                className="header-btn"
                title={minimized ? 'Expand' : 'Minimize'}
                onClick={() => setMinimized(!minimized)}
              >
                <Minus size={15} />
              </button>
              <button className="header-btn header-btn--close" title="Close" onClick={() => setOpen(false)}>
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Body (hidden when minimized) */}
          {!minimized && (
            <>
              {/* Messages */}
              <div className="chatbot-messages">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`msg-row ${msg.role === 'user' ? 'msg-row--user' : 'msg-row--bot'}`}
                  >
                    {msg.role === 'bot' && (
                      <div className="msg-avatar msg-avatar--bot">
                        <Sparkles size={13} />
                      </div>
                    )}

                    <div className={`msg-bubble ${msg.role === 'user' ? 'msg-bubble--user' : 'msg-bubble--bot'}`}>
                      <MessageText text={msg.text} />
                      <span className="msg-time">{formatTime(msg.time)}</span>
                    </div>

                    {msg.role === 'user' && (
                      <div className="msg-avatar msg-avatar--user">
                        <User size={13} />
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="msg-row msg-row--bot">
                    <div className="msg-avatar msg-avatar--bot">
                      <Sparkles size={13} />
                    </div>
                    <div className="msg-bubble msg-bubble--bot typing-bubble">
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick suggestions */}
              <div className="chatbot-suggestions">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    className="suggestion-chip"
                    onClick={() => sendMessage(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="chatbot-input-row">
                <textarea
                  ref={inputRef}
                  className="chatbot-input"
                  placeholder="Ask me anything about DevCruise..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                />
                <button
                  className={`send-btn ${input.trim() ? 'send-btn--active' : ''}`}
                  onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  title="Send message"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="chatbot-hint">Press Enter to send · Shift+Enter for new line</p>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default ChatBot;
