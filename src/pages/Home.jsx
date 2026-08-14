import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageSquare, BookOpen, NotebookPen, Map,
  ChevronRight, Lightbulb, Clock, Plus
} from 'lucide-react';
import { useCourse } from '../hooks/useCourseState';
import { recommendedTopics } from '../data/courseData';

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: 'easeOut' } },
};

// Read times per topic (mock)
const READ_TIMES = { t1: 12, t2: 10, t3: 15, t4: 14, t5: 8 };

export function Home() {
  const navigate = useNavigate();
  const { hasHistory, startNewChat, latestSession, continueLatest } = useCourse();

  const handleNewChat = () => {
    startNewChat();
    navigate('/chat');
  };

  const handleContinue = () => {
    continueLatest();
    navigate('/chat');
  };

  const handleViewAll = () => navigate('/history');

  const handleTopicClick = (topic) => {
    navigate(`/chat?topic=${encodeURIComponent(topic.name)}&promptId=${topic.promptId}`);
  };

  return (
    <motion.div
      className="home-page-container has-bottom-nav"
      variants={stagger}
      initial="initial"
      animate="animate"
    >
      {/* ── Top Hero Grid (New Chat + Continue) ── */}
      <div className="home-top-grid">
        {/* ── New Chat ── */}
        <motion.section variants={fadeUp} className="home-section">
          <div className="home-section-header">
            <span className="home-section-title">New Chat</span>
          </div>
          <div
            className="new-chat-home-card"
            onClick={handleNewChat}
            role="button"
            tabIndex={0}
            id="new-chat-primary-card"
            onKeyDown={(e) => e.key === 'Enter' && handleNewChat()}
          >
            <div className="new-chat-home-icon">
              <Plus size={20} />
            </div>
            <div className="new-chat-home-info">
              <div className="new-chat-home-name">Start a New Conversation</div>
              <div className="new-chat-home-meta">Ask the tutor — every answer cites a slide</div>
            </div>
            <ChevronRight size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
          </div>
        </motion.section>

        {/* ── Continue Previous Chat ── */}
        {hasHistory && latestSession && (
          <motion.section variants={fadeUp} className="home-section">
            <div className="home-section-header">
              <span className="home-section-title">Continue Previous Chat</span>
              <button className="home-link-btn" onClick={handleViewAll} id="view-all-btn">
                View all
              </button>
            </div>

            <div
              className="continue-chat-card"
              onClick={handleContinue}
              id="continue-chat-card"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleContinue()}
            >
              <div className="continue-chat-icon">
                <MessageSquare size={20} />
              </div>
              <div className="continue-chat-info">
                <div className="continue-chat-name">{latestSession.title}</div>
                <div className="continue-chat-meta">
                  {latestSession.messageCount} messages
                </div>
              </div>
              <button
                className="continue-pill-btn"
                onClick={(e) => { e.stopPropagation(); handleContinue(); }}
                id="continue-btn"
              >
                Continue
              </button>
            </div>
          </motion.section>
        )}
      </div>

      {/* ── Quick Access ── */}
      <motion.section variants={fadeUp} className="home-section">
        <div className="home-section-header">
          <div>
            <div className="home-section-title">Quick Access</div>
            <div className="home-section-sub">Jump to what you need</div>
          </div>
        </div>

        <div className="quick-access-grid">
          {[
            {
              id: 'lecture-slides',
              to: '/lectures',
              icon: BookOpen,
              title: 'Lecture Slides',
              desc: 'Browse lecture decks and notes',
              iconBg: '#EEF2FF',
              iconColor: '#6366F1',
            },
            {
              id: 'revision-hub',
              to: '/revision',
              icon: NotebookPen,
              title: 'Revision Hub',
              desc: 'Revise concepts and solve problems',
              iconBg: '#ECFDF5',
              iconColor: '#22C55E',
            },
            {
              id: 'course-map',
              to: '/map',
              icon: Map,
              title: 'Course Map',
              desc: 'Visualize syllabus and track progress',
              iconBg: '#FFF7ED',
              iconColor: '#F59E0B',
            },
          ].map(({ id, to, icon: Icon, title, desc, iconBg, iconColor }) => (
            <div
              key={id}
              className="quick-access-card"
              onClick={() => navigate(to)}
              role="button"
              tabIndex={0}
              id={`quick-access-${id}`}
              onKeyDown={(e) => e.key === 'Enter' && navigate(to)}
            >
              <div className="quick-access-top">
                <div className="quick-access-icon" style={{ background: iconBg, color: iconColor }}>
                  <Icon size={22} />
                </div>
                <ChevronRight size={14} className="quick-access-arrow" />
              </div>
              <div className="quick-access-title">{title}</div>
              <div className="quick-access-desc">{desc}</div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ── Recommended Topics ── */}
      <motion.section variants={fadeUp} className="home-section" id="recommended-topics-section">
        <div className="home-section-header">
          <span className="home-section-title">Recommended Topics</span>
        </div>

        <div className="recommended-list">
          {recommendedTopics.slice(0, 3).map((topic) => (
            <button
              key={topic.id}
              className="recommended-list-item"
              onClick={() => handleTopicClick(topic)}
              id={`recommended-topic-${topic.id}`}
            >
              <Lightbulb size={16} className="recommended-list-icon" />
              <span className="recommended-list-name">{topic.name}</span>
              <span className="recommended-list-time">
                <Clock size={11} style={{ display: 'inline', marginRight: 3 }} />
                {READ_TIMES[topic.id] ?? 10} min
              </span>
              <ChevronRight size={15} className="recommended-list-chevron" />
            </button>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
