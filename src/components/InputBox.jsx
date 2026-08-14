import React, { useState } from 'react';
import { Send, Paperclip, Square } from 'lucide-react';

export function InputBox({
  onSend,
  onStop,
  isStreaming = false,
  placeholder = "Ask anything about this course...",
  disabled = false,
  value: externalValue,
  onChange: externalOnChange
}) {
  const [internalValue, setInternalValue] = useState('');
  
  const value = externalValue !== undefined ? externalValue : internalValue;
  const setValue = externalOnChange || setInternalValue;

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (isStreaming) {
      onStop?.();
      return;
    }
    if (value.trim()) {
      onSend(value);
      if (externalValue === undefined) setInternalValue('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="input-box-container">
      <form className="input-box-inner" onSubmit={handleSubmit}>
        <button
          type="button"
          className="btn btn-icon"
          disabled
          title="Attachments not available in assignment scope"
          style={{ width: '36px', height: '36px', flexShrink: 0, opacity: 0.4 }}
          id="attach-file-btn"
        >
          <Paperclip size={18} />
        </button>

        <input
          type="text"
          className="input-field"
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled || (isStreaming ? false : false)}
          id="chat-message-input"
        />

        {isStreaming ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onStop}
            style={{ padding: '8px 14px', backgroundColor: 'var(--error)' }}
            title="Stop generating response"
            id="stop-stream-btn"
          >
            <Square size={16} fill="currentColor" />
            <span style={{ fontSize: '0.85rem' }}>Stop</span>
          </button>
        ) : (
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!value.trim() || disabled}
            style={{ width: '40px', height: '40px', padding: 0, borderRadius: '50%', flexShrink: 0 }}
            title="Send Message"
            id="send-message-btn"
          >
            <Send size={18} />
          </button>
        )}
      </form>
    </div>
  );
}
