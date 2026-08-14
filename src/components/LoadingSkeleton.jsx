import React from 'react';

export function LoadingSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '20px' }}>
      <div className="skeleton-pulse" style={{ height: '60px', width: '70%', alignSelf: 'flex-end', borderRadius: '16px' }} />
      <div className="skeleton-pulse" style={{ height: '100px', width: '85%', alignSelf: 'flex-start', borderRadius: '16px' }} />
      <div className="skeleton-pulse" style={{ height: '40px', width: '60%', alignSelf: 'flex-end', borderRadius: '16px' }} />
      <div className="skeleton-pulse" style={{ height: '120px', width: '80%', alignSelf: 'flex-start', borderRadius: '16px' }} />
    </div>
  );
}
