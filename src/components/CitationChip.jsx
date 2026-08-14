import React from 'react';
import { BookOpen } from 'lucide-react';
import { useCourse } from '../hooks/useCourseState';

export function CitationChip({ citation, onClick }) {
  const { openLectureViewer } = useCourse();

  const handleClick = (e) => {
    e.stopPropagation();
    if (onClick) {
      onClick(citation);
    } else {
      openLectureViewer(citation);
    }
  };

  // Extract week number if available from lecture string e.g. "Week 2 — Gradient Descent..."
  let displayText = citation.lecture || 'Lecture Note';
  const weekMatch = citation.lecture?.match(/Week\s+(\d+)/i);
  if (weekMatch && citation.slide) {
    displayText = `Week ${weekMatch[1]} • Slide ${citation.slide}`;
  } else if (citation.slide) {
    displayText = `${citation.lecture} • Slide ${citation.slide}`;
  }

  return (
    <button
      className="citation-chip"
      onClick={handleClick}
      title={`Open ${displayText} in Lecture Viewer`}
      aria-label={`Open lecture citation ${displayText}`}
      id={`citation-chip-${citation.slide || 'link'}`}
    >
      <BookOpen size={13} style={{ color: 'inherit' }} />
      <span>📖 {displayText}</span>
    </button>
  );
}
