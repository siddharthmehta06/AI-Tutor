import React from 'react';
import { CitationChip } from './CitationChip';

export function LectureReference({ citation, label = "Lecture Reference" }) {
  if (!citation) return null;
  return (
    <div style={{ marginTop: '12px' }}>
      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--lecture-orange)', marginBottom: '4px' }}>
        {label}
      </div>
      <CitationChip citation={citation} />
    </div>
  );
}
