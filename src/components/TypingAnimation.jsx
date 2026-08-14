import React, { useState, useEffect } from 'react';

const THINKING_MESSAGES = [
  'Tutor is thinking...',
  'Searching lecture notes...',
  'Analyzing slide references...'
];

export function TypingAnimation() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % THINKING_MESSAGES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="chat-bubble-wrapper chat-bubble-assistant">
      <div className="chat-sender-label">AI Tutor</div>
      <div className="chat-bubble" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>🤖</span>
          <span>{THINKING_MESSAGES[msgIndex]}</span>
        </span>
        <span className="typing-dots">
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
        </span>
      </div>
    </div>
  );
}
