import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check, AlertTriangle, RefreshCw } from 'lucide-react';
import { CitationChip } from './CitationChip';
import 'katex/dist/katex.min.css';

export const ChatBubble = React.memo(function ChatBubble({ message, onRetry }) {
  const [copiedCode, setCopiedCode] = useState(false);
  const isUser = message.role === 'user';

  const copyToClipboard = (codeText) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Custom components for ReactMarkdown
  const markdownComponents = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '');
      const codeString = String(children).replace(/\n$/, '');

      if (!inline && match) {
        return (
          <div className="code-block-wrapper">
            <div className="code-block-header">
              <span>{match[1]}</span>
              <button
                className="code-copy-btn"
                onClick={() => copyToClipboard(codeString)}
                title="Copy code"
              >
                {copiedCode ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedCode ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <SyntaxHighlighter
              style={vscDarkPlus}
              language={match[1]}
              PreTag="div"
              customStyle={{ margin: 0, padding: '14px', fontSize: '0.85rem' }}
              {...props}
            >
              {codeString}
            </SyntaxHighlighter>
          </div>
        );
      }
      return (
        <code className={className} style={{ background: '#F1F5F9', padding: '2px 6px', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }} {...props}>
          {children}
        </code>
      );
    },
    table({ children }) {
      return (
        <div className="table-responsive-wrapper">
          <div className="table-swipe-hint">
            <span>← Swipe to view table →</span>
          </div>
          <div className="table-responsive">
            <table>{children}</table>
          </div>
        </div>
      );
    }
  };

  if (isUser) {
    return (
      <div className="chat-bubble-wrapper chat-bubble-user">
        <div className="chat-sender-label">You</div>
        <div className="chat-bubble">
          {message.content}
        </div>
      </div>
    );
  }

  // Refusal check (Requirement 5: Tutor doesn't know / Course material boundary)
  const isRefusal =
    message.scenarioId === 'refusal' ||
    message.content.includes("could not find") ||
    message.content.includes("don't have access") ||
    message.isRefusal;

  return (
    <div className="chat-bubble-wrapper chat-bubble-assistant">
      <div className="chat-sender-label">AI Tutor</div>
      <div className="chat-bubble">
        {isRefusal ? (
          <div className="tutor-info-card" style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px', marginTop: '4px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>🤖</span>
              <div className="tutor-info-card-text">
                <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {message.content}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Try another question or browse the lecture slides.
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="markdown-body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm, remarkMath]}
              rehypePlugins={[rehypeKatex]}
              components={markdownComponents}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        {/* Citations */}
        {message.citations && message.citations.length > 0 && (
          <div style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Citations &amp; Lecture Sources:
            </div>
            {message.citations.map((cit, idx) => (
              <CitationChip key={idx} citation={cit} />
            ))}
          </div>
        )}

        {/* Interrupted Error State (Issue 1 Fix) */}
        {message.isError && (
          <div
            className="tutor-error-card"
            style={{
              marginTop: '10px',
              padding: '12px 14px',
              background: '#FFFBEB',
              border: '1px solid #FCD34D',
              borderRadius: '10px',
              color: '#92400E',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                flexWrap: 'wrap',
                width: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600, flexShrink: 0 }}>
                <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                <span>⚠ Response interrupted</span>
              </div>
              {onRetry && (
                <button
                  className="btn btn-secondary"
                  style={{
                    padding: '4px 12px',
                    fontSize: '0.78rem',
                    height: 'auto',
                    flexShrink: 0,
                    cursor: 'pointer',
                  }}
                  onClick={onRetry}
                  id="retry-response-btn"
                >
                  <RefreshCw size={12} style={{ marginRight: '4px' }} /> Retry
                </button>
              )}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#B45309', wordBreak: 'break-word', lineHeight: 1.4 }}>
              The tutor couldn't finish this answer.
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
