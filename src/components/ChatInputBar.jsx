import React, { useState, useRef } from 'react';
import { Paperclip, Square, Send } from 'lucide-react';

export const ChatInputBar = React.memo(function ChatInputBar({
  onSend,
  onStop,
  isStreaming,
  isThinking,
}) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const canSend = text.trim().length > 0 && !isThinking && !isStreaming;

  const handleChange = (e) => {
    const val = e.target.value;
    setText(val);
    requestAnimationFrame(() => {
      const ta = textareaRef.current;
      if (ta) {
        ta.style.height = 'auto';
        ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
      }
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (canSend) {
        const messageToSend = text.trim();
        setText('');
        if (textareaRef.current) textareaRef.current.style.height = 'auto';
        onSend(messageToSend);
      }
    }
  };

  const handleSendClick = (e) => {
    e.preventDefault();
    if (canSend) {
      const messageToSend = text.trim();
      setText('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
      onSend(messageToSend);
    }
  };

  const handleInputFocus = () => {
    document.body.classList.add('keyboard-open');
  };

  const handleInputBlur = () => {
    document.body.classList.remove('keyboard-open');
  };

  return (
    <div className="chat-fixed-bottom">
      <div className="chat-input-row">
        <button
          type="button"
          className="chat-attachment-btn"
          title="Attach file or image"
          aria-label="Attach file"
          id="chat-attach-btn"
          onClick={() => alert('Feature coming soon: Attach slide or document!')}
        >
          <Paperclip size={18} />
        </button>

        <textarea
          ref={textareaRef}
          className="chat-textarea"
          placeholder="Ask anything about this course..."
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          rows={1}
          disabled={isThinking}
          id="chat-input-textarea"
          aria-label="Message input"
        />

        {isStreaming ? (
          <button
            className="stop-btn"
            onClick={onStop}
            id="stop-stream-btn"
            aria-label="Stop generating"
          >
            <Square size={14} fill="currentColor" />
            Stop
          </button>
        ) : (
          <button
            type="button"
            className="send-btn-circle"
            onMouseDown={(e) => e.preventDefault()}
            onTouchStart={(e) => e.preventDefault()}
            onClick={handleSendClick}
            disabled={!canSend}
            id="send-message-btn"
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        )}
      </div>
    </div>
  );
});
