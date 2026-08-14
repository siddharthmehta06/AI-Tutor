import React from 'react';
import { HelpCircle } from 'lucide-react';

export function QuestionCard({ question, onClick }) {
  return (
    <div
      className="question-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      id={`question-card-${question.id || 'item'}`}
    >
      <div
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          backgroundColor: 'var(--surface-accent)',
          color: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}
      >
        <HelpCircle size={18} />
      </div>
      <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
        ❓ {question.text || question}
      </span>
    </div>
  );
}
