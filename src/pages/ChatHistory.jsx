import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, ChevronRight, Clock } from 'lucide-react';
import { useCourse } from '../hooks/useCourseState';

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
};

function formatTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function ChatHistory() {
  const navigate = useNavigate();
  const { sessions, loadSession } = useCourse();

  const handleOpen = (sessionId) => {
    loadSession(sessionId);
    navigate('/chat');
  };

  // Newest first
  const sorted = [...sessions].reverse();
  const isEmpty = sorted.length === 0;

  return (
    <div className="page-container has-bottom-nav">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{ marginBottom: 4 }}
      >
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Chat History
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>
          {sorted.length} conversation{sorted.length !== 1 ? 's' : ''}
        </p>
      </motion.div>

      {isEmpty ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 20px',
            gap: 12,
            textAlign: 'center',
          }}
        >
          <MessageSquare size={40} style={{ color: 'var(--border-color)' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            No conversations yet. Start a new chat from the Home screen.
          </p>
        </motion.div>
      ) : (
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          <div className="history-session-list">
            {sorted.map((session) => (
              <motion.button
                key={session.id}
                className="history-session-item"
                onClick={() => handleOpen(session.id)}
                id={`history-session-${session.id}`}
                variants={fadeUp}
                whileTap={{ scale: 0.98 }}
              >
                {/* Icon */}
                <div className="history-session-icon">
                  <MessageSquare size={17} />
                </div>

                {/* Text */}
                <div className="history-session-text">
                  <div className="history-session-title">{session.title}</div>
                  <div className="history-session-preview">{session.preview}</div>
                  <div className="history-session-meta">
                    <Clock size={11} style={{ flexShrink: 0 }} />
                    {formatTime(session.timestamp)}
                    &nbsp;·&nbsp;
                    {session.messageCount} message{session.messageCount !== 1 ? 's' : ''}
                  </div>
                </div>

                {/* Arrow */}
                <ChevronRight size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
