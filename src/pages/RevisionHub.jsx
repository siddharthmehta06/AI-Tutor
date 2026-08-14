import React, { useState } from 'react';
import '../styles/chat.css';
import { SearchBar } from '../components/SearchBar';
import { QuestionCard } from '../components/QuestionCard';
import { FormulaCard } from '../components/FormulaCard';
import { CitationChip } from '../components/CitationChip';
import { RevisionCard } from '../components/RevisionCard';
import { InputBox } from '../components/InputBox';
import { ChatBubble } from '../components/ChatBubble';
import { courseConcepts, lecturesData } from '../data/courseData';
import { streamResponse, matchScenario } from '../utils/mockStream';
import { useCourse } from '../hooks/useCourseState';
import { BookOpen, HelpCircle, CheckCircle2, Sparkles } from 'lucide-react';

export function RevisionHub() {
  const { activeRevisionTopic, setActiveRevisionTopic } = useCourse();
  const [searchQuery, setSearchQuery] = useState(activeRevisionTopic || '');
  const [selectedTopic, setSelectedTopic] = useState(activeRevisionTopic || null);
  const [activeQuestionModal, setActiveQuestionModal] = useState(null);

  // Doubts / Q&A inside Revision Workspace
  const [workspaceDoubt, setWorkspaceDoubt] = useState('');
  const [isStreamingDoubt, setIsStreamingDoubt] = useState(false);
  const [doubtResponse, setDoubtResponse] = useState(null);

  const handleSelectTopic = (topicName) => {
    setSelectedTopic(topicName);
    setSearchQuery(topicName);
    setActiveRevisionTopic(topicName);
  };

  // Preset topic revision content mapped from course data
  const getTopicData = (topic) => {
    const topicLower = (topic || '').toLowerCase();
    
    if (topicLower.includes('gradient descent')) {
      return {
        title: 'Gradient Descent & Backpropagation',
        quickPoints: [
          'Iterative optimization algorithm to minimize loss by stepping opposite to the gradient: w ← w - η ∇L.',
          'Learning rate η controls step size: too small crawls, too large diverges or oscillates.',
          'Mini-batch gradient descent is the standard trade-off between gradient accuracy and hardware performance.',
          'Backpropagation applies the chain rule systematically to pass error derivatives backward through layers.'
        ],
        formula: 'w \\leftarrow w - \\eta \\nabla_w L(w)',
        questions: [
          {
            id: 'q1',
            question: 'What is Gradient Descent?',
            answer: 'An optimization algorithm that iteratively updates model parameters in the direction of steepest loss decrease.',
            formula: 'w \\leftarrow w - \\eta \\nabla_w L',
            citation: { lecture: 'Week 2 — Gradient Descent and Backpropagation', slide: 3 }
          },
          {
            id: 'q2',
            question: 'Why Learning Rate matters?',
            answer: 'Setting η too large causes loss divergence. Setting η too small leads to extremely slow convergence.',
            citation: { lecture: 'Week 2 — Gradient Descent and Backpropagation', slide: 4 }
          },
          {
            id: 'q3',
            question: 'Difference between SGD and Mini-Batch?',
            answer: 'SGD updates on 1 example (noisy, fast). Mini-batch uses 32–256 examples (balanced, GPU efficient).',
            citation: { lecture: 'Week 2 — Gradient Descent and Backpropagation', slide: 5 }
          }
        ],
        citations: [
          { lecture: 'Week 2 — Gradient Descent and Backpropagation', slide: 3 },
          { lecture: 'Week 2 — Gradient Descent and Backpropagation', slide: 8 }
        ]
      };
    }

    if (topicLower.includes('regularization') || topicLower.includes('l1') || topicLower.includes('l2')) {
      return {
        title: 'Regularization & Generalization',
        quickPoints: [
          'L2 Regularization (Ridge) adds λ ∑ w_j² penalty: shrinks weights smoothly toward zero.',
          'L1 Regularization (Lasso) adds λ ∑ |w_j| penalty: drives small weights to exactly zero (feature selection).',
          'Overfitting occurs when model fits training noise; validation loss turning upward is the signal.',
          'Early stopping halts training at the validation loss minimum — the cheapest regularizer.'
        ],
        formula: 'L_{\\text{reg}} = L + \\lambda \\sum_{j=1}^{d} w_j^2',
        questions: [
          {
            id: 'rq1',
            question: 'Difference between L1 and L2 regularization?',
            answer: 'L2 shrinks weights toward zero without setting them to zero. L1 sets irrelevant weights exactly to zero.',
            formula: 'L_1 = \\lambda \\sum |w_j|, \\quad L_2 = \\lambda \\sum w_j^2',
            citation: { lecture: 'Week 3 — Regularization and Generalization', slide: 6 }
          },
          {
            id: 'rq2',
            question: 'Why does L1 produce exact zero weights?',
            answer: 'L1 constraint boundary is a diamond with sharp corners on coordinate axes where loss contours tend to hit.',
            citation: { lecture: 'Week 3 — Regularization and Generalization', slide: 8 }
          }
        ],
        citations: [
          { lecture: 'Week 3 — Regularization and Generalization', slide: 6 },
          { lecture: 'Week 3 — Regularization and Generalization', slide: 14 }
        ]
      };
    }

    // Generic fallback for any other topic
    return {
      title: topic || 'Linear Models & Loss Functions',
      quickPoints: [
        'Supervised learning predicts outputs y for unseen inputs x using labeled training pairs (x, y).',
        'Squared error loss penalizes large errors quadratically, making it sensitive to extreme outliers.',
        'Cross-entropy loss (log loss) is preferred for classification to penalize confident wrong predictions.',
        'The closed-form solution w* = (XᵀX)⁻¹Xᵀy exists for linear regression but requires matrix inversion.'
      ],
      formula: 'f(x) = w^T x + b',
      questions: [
        {
          id: 'gq1',
          question: 'What is the vanishing gradient problem?',
          answer: 'Sigmoid derivative is at most 0.25. Multiplying 10 layers scales gradients by 0.25^10 ≈ 10^-6, stopping learning.',
          citation: { lecture: 'Week 2 — Gradient Descent and Backpropagation', slide: 9 }
        },
        {
          id: 'gq2',
          question: 'Why does ReLU fix vanishing gradients?',
          answer: 'ReLU derivative is exactly 1 for positive inputs, passing gradients back unchanged without shrinking.',
          citation: { lecture: 'Week 2 — Gradient Descent and Backpropagation', slide: 11 }
        }
      ],
      citations: [
        { lecture: 'Week 1 — Linear Models and Loss Functions', slide: 3 },
        { lecture: 'Week 1 — Linear Models and Loss Functions', slide: 10 }
      ]
    };
  };

  const handleAskWorkspaceDoubt = async (doubtText) => {
    if (!doubtText.trim()) return;

    setIsStreamingDoubt(true);
    setDoubtResponse({ question: doubtText, text: '', isStreaming: true });

    const scenario = matchScenario(doubtText);
    let accumulated = '';

    try {
      const generator = streamResponse(scenario);
      for await (const chunk of generator) {
        accumulated += chunk;
        setDoubtResponse({ question: doubtText, text: accumulated, citations: scenario.citations, isStreaming: true });
      }
      setDoubtResponse({ question: doubtText, text: accumulated, citations: scenario.citations, isStreaming: false });
    } catch (err) {
      setDoubtResponse({ question: doubtText, text: accumulated || 'Response interrupted.', citations: scenario.citations, isStreaming: false, isError: true });
    } finally {
      setIsStreamingDoubt(false);
      setWorkspaceDoubt('');
    }
  };

  const topicData = selectedTopic ? getTopicData(selectedTopic) : null;

  return (
    <div className="page-container has-bottom-nav">
      {/* Search Header */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h1 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }} id="revision-hub-title">
          📚 Revision Hub
        </h1>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onSelectTopic={handleSelectTopic}
          placeholder="Search topic (e.g. Gradient Descent, Regularization)..."
        />
      </div>

      {/* INITIAL STATE (when no topic selected) */}
      {!selectedTopic ? (
        <div className="revision-initial-state" id="revision-initial-state-view">
          <div style={{ fontSize: '3rem', margin: '10px 0' }}>📖</div>
          <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)' }}>Ready to Revise?</h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '380px' }}>
            Search for a topic you've already learned to open your revision notebook.
          </p>
        </div>
      ) : (
        /* REVISION WORKSPACE (Exact section order) */
        <div className="revision-workspace" id="revision-workspace-view">
          {/* 1. 📘 Topic Name */}
          <div style={{ background: 'var(--surface-accent)', border: '1px solid var(--primary-light)', padding: '16px 20px', borderRadius: 'var(--radius-card)' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-dark)', textTransform: 'uppercase' }}>
              📘 Revision Workspace
            </div>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary-dark)', marginTop: '2px' }}>
              {topicData.title}
            </h2>
          </div>

          {/* 2. 📖 Quick Revision */}
          <section>
            <div className="workspace-section-header">
              <span>📖 Quick Revision</span>
            </div>
            <div className="quick-revision-list">
              <ul>
                {topicData.quickPoints.map((pt, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} className="bullet-icon" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 3. 📐 Important Formula */}
          {topicData.formula && (
            <section>
              <div className="workspace-section-header">
                <span>📐 Important Formula</span>
              </div>
              <FormulaCard formula={topicData.formula} title={`${topicData.title} Key Equation`} />
            </section>
          )}

          {/* 4. 💬 Questions You Asked */}
          <section>
            <div className="workspace-section-header">
              <span>💬 Questions You Asked</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {topicData.questions.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q.question}
                  onClick={() => setActiveQuestionModal(q)}
                />
              ))}
            </div>
          </section>

          {/* 5. 📖 Lecture References */}
          <section>
            <div className="workspace-section-header">
              <span>📖 Lecture References</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {topicData.citations.map((cit, idx) => (
                <CitationChip key={idx} citation={cit} />
              ))}
            </div>
          </section>

          {/* 6. 💡 Continue Learning */}
          <section className="revision-continue-learning">
            <div className="workspace-section-header" style={{ border: 'none', padding: 0, margin: 0 }}>
              <Sparkles size={18} style={{ color: 'var(--primary)' }} />
              <span>💡 Ask a doubt about this topic</span>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                className="input-field"
                style={{ background: '#F8FAFC', padding: '10px 14px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}
                placeholder="Ask a doubt about this topic..."
                value={workspaceDoubt}
                onChange={(e) => setWorkspaceDoubt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAskWorkspaceDoubt(workspaceDoubt);
                }}
                disabled={isStreamingDoubt}
                id="revision-doubt-input"
              />
              <button
                className="btn btn-primary"
                onClick={() => handleAskWorkspaceDoubt(workspaceDoubt)}
                disabled={!workspaceDoubt.trim() || isStreamingDoubt}
                id="send-revision-doubt-btn"
              >
                Send
              </button>
            </div>

            {/* In-workspace doubt streaming response */}
            {doubtResponse && (
              <div style={{ marginTop: '14px', borderTop: '1px solid var(--border-color)', paddingTop: '14px' }}>
                <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Question: "{doubtResponse.question}"
                </div>
                <ChatBubble
                  message={{
                    id: 'doubt-resp',
                    role: 'assistant',
                    content: doubtResponse.text,
                    citations: doubtResponse.citations || [],
                    isError: doubtResponse.isError
                  }}
                />
              </div>
            )}
          </section>
        </div>
      )}

      {/* Revision Card Centered Modal */}
      {activeQuestionModal && (
        <RevisionCard
          questionData={activeQuestionModal}
          onClose={() => setActiveQuestionModal(null)}
        />
      )}
    </div>
  );
}
