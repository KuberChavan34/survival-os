import { useState, useRef, useEffect } from 'react';
import { offlineAIRespond, SURVIVAL_GUIDES } from '../survivalLogic';

const SurvivalIntel = ({ onNavigate }) => {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: "Survival OS Tactical Intel online. I am your local survival intelligence engine. I work without internet, without APIs, and without external connection. State your emergency for immediate tactical guidance.",
      guide: null
    }
  ]);
  const [input, setInput] = useState('');
  const [selectedGuide, setSelectedGuide] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    const aiResponse = offlineAIRespond(input);
    const aiMsg = { role: 'ai', text: aiResponse.text, guide: aiResponse.guide, guideKey: aiResponse.guideKey };

    setMessages(prev => [...prev, userMsg, aiMsg]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="ai-view animate-fade-in">
      <div className="glass-panel ai-header">
        <h2 className="pirate-title">🧠 TACTICAL INTEL</h2>
        <p className="ai-status">
          <span className="status-dot offline-ready"></span>
          LOCAL LOGIC ENGINE: v3.0 ACTIVE
        </p>
      </div>

      <div className="chat-container">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-bubble ${msg.role}`}>
            {msg.role === 'ai' && <span className="ai-avatar">🤖</span>}
            <div className="bubble-content">
              <p>{msg.text}</p>
              {msg.guide && (
                <button
                  className="guide-link-btn"
                  onClick={() => setSelectedGuide(msg.guide)}
                >
                  📖 VIEW STEP-BY-STEP: {msg.guide.title}
                </button>
              )}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          className="chat-input"
          placeholder="Describe your situation... (e.g. 'I'm bleeding' or 'I need water')"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={2}
        />
        <button className="send-btn" onClick={handleSend}>
          SEND
        </button>
      </div>

      {selectedGuide && (
        <div className="guide-overlay animate-slide-up" onClick={() => setSelectedGuide(null)}>
          <div className="guide-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-guide" onClick={() => setSelectedGuide(null)}>×</button>
            <h2>{selectedGuide.icon} {selectedGuide.title}</h2>
            <div className="steps-list">
              {selectedGuide.steps.map((step, i) => (
                <div key={i} className="step-item">
                  <span className="step-number">{i + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
            <div className="items-list">
              <strong>Useful Items:</strong> {selectedGuide.items_needed.join(', ')}
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .ai-view {
          display: flex;
          flex-direction: column;
          height: calc(100vh - 160px);
        }
        .ai-header {
          text-align: center;
          flex-shrink: 0;
        }
        .ai-status {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          font-weight: 800;
          color: #4caf50;
          letter-spacing: 1px;
          font-family: 'Bebas Neue', cursive;
        }
        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #4caf50;
          animation: pulse-dot 2s infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; box-shadow: 0 0 4px #4caf50; }
          50% { opacity: 0.5; box-shadow: 0 0 12px #4caf50; }
        }
        .chat-container {
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 0.5rem 0;
          margin-bottom: 1rem;
        }
        .chat-bubble {
          display: flex;
          gap: 0.6rem;
          max-width: 90%;
        }
        .chat-bubble.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }
        .chat-bubble.ai {
          align-self: flex-start;
        }
        .ai-avatar {
          font-size: 1.8rem;
          flex-shrink: 0;
          margin-top: 0.2rem;
        }
        .bubble-content {
          padding: 0.8rem 1rem;
          border-radius: 12px;
          line-height: 1.5;
          font-size: 0.9rem;
        }
        .chat-bubble.ai .bubble-content {
          background: var(--color-glass-bg);
          border: 1px solid var(--color-glass-border);
        }
        .chat-bubble.user .bubble-content {
          background: rgba(244, 194, 66, 0.2);
          border: 1px solid rgba(244, 194, 66, 0.4);
          color: var(--color-alabaster);
        }
        .guide-link-btn {
          background: rgba(244, 194, 66, 0.2);
          border: 1px solid var(--color-pirate-gold);
          color: var(--color-pirate-gold);
          padding: 0.5rem 0.8rem;
          border-radius: 6px;
          font-family: 'Bebas Neue', cursive;
          font-size: 0.9rem;
          cursor: pointer;
          margin-top: 0.8rem;
          display: block;
          width: 100%;
          text-align: center;
          letter-spacing: 1px;
        }
        .chat-input-area {
          display: flex;
          gap: 0.5rem;
          flex-shrink: 0;
        }
        .chat-input {
          flex: 1;
          resize: none;
          margin-bottom: 0;
          font-size: 0.9rem;
        }
        .send-btn {
          background: var(--color-pirate-gold);
          color: #000;
          border: 2px solid #b8860b;
          padding: 0 1.2rem;
          font-family: 'Bebas Neue', cursive;
          font-size: 1.1rem;
          border-radius: 6px;
          cursor: pointer;
          letter-spacing: 1px;
          white-space: nowrap;
        }
        /* Guide Overlay */
        .guide-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(5px);
          z-index: 100;
          display: flex;
          align-items: flex-end;
        }
        .guide-content {
          background: var(--color-ocean-dark);
          width: 100%;
          border-top: 3px solid var(--color-pirate-gold);
          border-radius: 24px 24px 0 0;
          padding: 2rem;
          max-height: 85vh;
          overflow-y: auto;
          position: relative;
        }
        .close-guide {
          position: absolute;
          top: 1rem; right: 1.5rem;
          background: none; border: none;
          color: white; font-size: 2rem; cursor: pointer;
        }
        .guide-content h2 {
          font-family: 'Bebas Neue', cursive;
          font-size: 1.8rem;
          color: var(--color-pirate-gold);
          margin-bottom: 1.5rem;
          border: none;
          padding: 0;
        }
        .step-item {
          display: flex; gap: 1rem;
          margin-bottom: 1rem;
          background: rgba(255,255,255,0.05);
          padding: 0.8rem;
          border-radius: 8px;
        }
        .step-number {
          background: var(--color-pirate-gold);
          color: #000;
          width: 26px; height: 26px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: bold;
          flex-shrink: 0;
          font-size: 0.85rem;
        }
        .step-item p { font-size: 0.85rem; line-height: 1.5; }
        .items-list {
          margin-top: 1.5rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 0.85rem;
          opacity: 0.8;
        }
      `}} />
    </div>
  );
};

export default SurvivalIntel;
