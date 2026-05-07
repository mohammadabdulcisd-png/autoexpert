import { useState, useRef, useEffect } from 'react';
import api from '../api';

const WELCOME = { role: 'ai', text: 'Assalam o Alaikum! 👋 I am AutoExpert AI. Ask me anything about your car or our services — in English or Urdu!' };

export default function Chatbot() {
  const [open,     setOpen]     = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input,    setInput]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMsg = (role, text) =>
    setMessages((prev) => [...prev, { role, text }]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    addMsg('user', text);
    setLoading(true);

    try {
      const { data } = await api.post('/chat', { message: text });
      addMsg('ai', data.reply);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        'Sorry, I could not connect right now. Please try again.';
      addMsg('error', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-launcher">
      {open && (
        <div className="chat-window">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-title">
              <i className="fas fa-robot" />
              AutoExpert AI
              <span className="chat-online-dot" />
            </div>
            <button className="chat-close-btn" onClick={() => setOpen(false)} aria-label="Close chat">
              <i className="fas fa-times" />
            </button>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div 
  key={i} 
  className={`chat-msg ${m.role}`} 
  dangerouslySetInnerHTML={{ __html: m.text.replace(/\n/g, '<br/>') }} 
 />
            ))}
            {loading && (
              <div className="chat-msg ai typing">
                <i className="fas fa-circle-notch fa-spin me-1" /> Typing…
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="chat-input-row">
            <input
              className="chat-input"
              type="text"
              placeholder="Apna sawal likhein…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              disabled={loading}
              aria-label="Chat input"
            />
            <button
              className="chat-send-btn"
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <i className="fas fa-paper-plane" />
            </button>
          </div>
        </div>
      )}

      <button
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close AI Chat' : 'Open AI Chat'}
        title="AutoExpert AI Assistant"
      >
        <i className={`fas ${open ? 'fa-times' : 'fa-comments'}`} />
      </button>
    </div>
  );
}
