import React from 'react';
import '../styles/chat.css';
import { useNavigate } from 'react-router-dom';
import { Map, CheckCircle2, Clock, Circle, ChevronRight, BookOpen } from 'lucide-react';
import { courseConcepts } from '../data/courseData';
import { useCourse } from '../hooks/useCourseState';
import { Card } from '../components/Card';

export function CourseMap() {
  const navigate = useNavigate();
  const { setActiveRevisionTopic } = useCourse();

  const handleTopicClick = (concept) => {
    setActiveRevisionTopic(concept.name);
    navigate('/revision');
  };

  // Group concepts by module/week
  const modules = [
    {
      title: 'Module 1: Foundations of Linear Models',
      week: 1,
      concepts: courseConcepts.filter((c) => c.week === 1)
    },
    {
      title: 'Module 2: Optimization & Neural Network Training',
      week: 2,
      concepts: courseConcepts.filter((c) => c.week === 2)
    },
    {
      title: 'Module 3: Generalization & Regularization Techniques',
      week: 3,
      concepts: courseConcepts.filter((c) => c.week === 3)
    }
  ];

  return (
    <div className="page-container has-bottom-nav">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <h1 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }} id="course-map-title">
          🗺️ Course Syllabus & Skill Tree
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Click any concept node to jump directly into its Revision Workspace.
        </p>
      </div>

      <div className="course-map-tree" id="syllabus-tree-container">
        {modules.map((mod) => (
          <div key={mod.week} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-dark)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {mod.title}
            </div>

            {mod.concepts.map((concept) => {
              const isCompleted = concept.status === 'completed';
              const isCurrent = concept.status === 'current';

              return (
                <div
                  key={concept.id}
                  className="map-node-card"
                  onClick={() => handleTopicClick(concept)}
                  id={`map-node-${concept.id}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: isCompleted
                          ? 'var(--success-bg)'
                          : isCurrent
                          ? 'var(--warning-bg)'
                          : 'var(--page-bg)',
                        color: isCompleted
                          ? 'var(--success)'
                          : isCurrent
                          ? 'var(--warning)'
                          : 'var(--inactive-grey)',
                        flexShrink: 0
                      }}
                    >
                      {isCompleted ? <CheckCircle2 size={20} /> : isCurrent ? <Clock size={20} /> : <Circle size={18} />}
                    </div>

                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {concept.name}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Week {concept.week} Core Subject
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      className={`map-status-pill ${
                        isCompleted ? 'status-completed' : isCurrent ? 'status-current' : 'status-remaining'
                      }`}
                    >
                      {isCompleted ? 'Completed' : isCurrent ? 'In Progress' : 'Upcoming'}
                    </span>
                    <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
