import React from 'react';
import { BookOpen } from 'lucide-react';

export function TopicCard({ topic, onClick }) {
  return (
    <button
      className="topic-pill"
      onClick={onClick}
      id={`topic-pill-${topic.id || 'btn'}`}
    >
      <BookOpen size={14} style={{ color: 'var(--primary)' }} />
      <span>{topic.name}</span>
    </button>
  );
}
