import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Square, Paperclip, RefreshCw, AlertTriangle, Bot } from 'lucide-react';
import { useCourse } from '../hooks/useCourseState';
import { LearningJourney } from '../components/LearningJourney';
import { ChatBubble } from '../components/ChatBubble';
import { TypingAnimation } from '../components/TypingAnimation';
import { ChatInputBar } from '../components/ChatInputBar';
import { streamResponse, matchScenario, getScenario } from '../utils/mockStream';

import '../styles/chat.css';

export function Chat() {
  const [searchParams] = useSearchParams();
  const { messages, addMessage } = useCourse();

  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [currentScenario, setCurrentScenario] = useState(null);
  const [lastUserPrompt, setLastUserPrompt] = useState('');

  const abortControllerRef = useRef(null);
  const chatBottomRef = useRef(null);
  const textareaRef = useRef(null);
  const didAutoSendRef = useRef(false);

  const scrollToBottom = useCallback(() => {
    const el = messagesAreaRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  // Track whether user is already scrolled near the bottom
  const isAtBottomRef = useRef(true);
  const messagesAreaRef = useRef(null);

  // High-performance streaming buffer & 60fps rAF engine refs
  const targetBufferRef = useRef('');
  const currentDisplayedRef = useRef('');
  const isStreamDoneRef = useRef(false);
  const streamErrorRef = useRef(null);
  const animFrameIdRef = useRef(null);

  // Clean up rAF loop on unmount
  useEffect(() => {
    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, []);

  const checkIfAtBottom = (el) => {
    if (!el) return true;
    return el.scrollHeight - el.scrollTop - el.clientHeight < 60;
  };

  // When messages array changes: reset to top if empty, auto-scroll to bottom if messaging
  useEffect(() => {
    if (messages.length === 0) {
      if (messagesAreaRef.current) {
        messagesAreaRef.current.scrollTop = 0;
      }
    } else if (isAtBottomRef.current) {
      scrollToBottom();
    }
  }, [messages, streamingText, isThinking, scrollToBottom]);

  // 60fps Typewriter Animation Loop
  const startAnimationLoop = useCallback((onComplete) => {
    if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);

    const step = () => {
      const target = targetBufferRef.current;
      const current = currentDisplayedRef.current;

      if (current.length < target.length) {
        setIsThinking(false);

        const backlog = target.length - current.length;
        // Smooth 60fps typewriter pace: advance 1-4 chars per frame based on backlog
        const stepSize = Math.max(1, Math.min(4, Math.ceil(backlog / 4)));
        const nextText = target.slice(0, current.length + stepSize);

        currentDisplayedRef.current = nextText;
        setStreamingText(nextText);

        if (isAtBottomRef.current) {
          scrollToBottom();
        }
      }

      // Termination check: Stream generator is finished AND unspooling buffer caught up
      if (isStreamDoneRef.current && currentDisplayedRef.current.length >= targetBufferRef.current.length) {
        animFrameIdRef.current = null;
        if (onComplete) onComplete();
        return;
      }

      animFrameIdRef.current = requestAnimationFrame(step);
    };

    animFrameIdRef.current = requestAnimationFrame(step);
  }, [scrollToBottom]);

  // Auto-resize textarea asynchronously to prevent blocking the input event thread
  const handleTextareaChange = (e) => {
    const val = e.target.value;
    setInputText(val);
    requestAnimationFrame(() => {
      const ta = textareaRef.current;
      if (ta) {
        ta.style.height = 'auto';
        ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
      }
    });
  };

  // Handle URL query params for topic prefill from Home
  useEffect(() => {
    if (didAutoSendRef.current) return;
    const topicParam = searchParams.get('topic');
    const promptIdParam = searchParams.get('promptId');
    if (topicParam || promptIdParam) {
      didAutoSendRef.current = true;
      const promptText = topicParam
        ? `Tell me about: ${topicParam}`
        : 'Can you explain this?';
      const scenarioId = promptIdParam || 'plain';
      handleSendMessage(promptText, scenarioId);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSendMessage = useCallback(async (text, overrideScenarioId = null) => {
    const userText = (text || '').trim();
    if (!userText) return;

    setLastUserPrompt(userText);

    const userMsg = {
      id: `m_user_${Date.now()}`,
      role: 'user',
      created_at: new Date().toISOString(),
      content: userText,
    };
    addMessage(userMsg);

    const scenario = overrideScenarioId
      ? getScenario(overrideScenarioId)
      : matchScenario(userText);
    setCurrentScenario(scenario);

    setIsThinking(true);
    setIsStreaming(true);
    setStreamingText('');

    targetBufferRef.current = '';
    currentDisplayedRef.current = '';
    isStreamDoneRef.current = false;
    streamErrorRef.current = null;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    // Start 60fps rAF unspooling loop
    const completionPromise = new Promise((resolve) => {
      startAnimationLoop(resolve);
    });

    try {
      const generator = streamResponse(scenario, { signal: controller.signal });
      for await (const chunk of generator) {
        if (controller.signal.aborted) break;
        targetBufferRef.current += chunk;
      }
    } catch (err) {
      console.warn('Stream error:', err.message);
      streamErrorRef.current = err.message;
    } finally {
      isStreamDoneRef.current = true;
    }

    // Wait until animation loop finishes unspooling buffer
    await completionPromise;

    const finalContent = currentDisplayedRef.current || targetBufferRef.current;

    if (!controller.signal.aborted) {
      if (streamErrorRef.current) {
        const errMsg = {
          id: `m_assistant_err_${Date.now()}`,
          role: 'assistant',
          created_at: new Date().toISOString(),
          content: finalContent || '',
          citations: scenario.citations || [],
          isError: true,
          errorMessage: streamErrorRef.current,
        };
        addMessage(errMsg);
        streamErrorRef.current = null;
      } else {
        const assistantMsg = {
          id: `m_assistant_${Date.now()}`,
          role: 'assistant',
          created_at: new Date().toISOString(),
          content: finalContent,
          citations: scenario.citations || [],
          scenarioId: scenario.id,
        };
        addMessage(assistantMsg);
      }
    }

    setIsThinking(false);
    setIsStreaming(false);
    setStreamingText('');
    targetBufferRef.current = '';
    currentDisplayedRef.current = '';
    abortControllerRef.current = null;
  }, [addMessage, startAnimationLoop]);

  const handleStop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    isStreamDoneRef.current = true;
    if (animFrameIdRef.current) {
      cancelAnimationFrame(animFrameIdRef.current);
      animFrameIdRef.current = null;
    }

    const currentContent = currentDisplayedRef.current || targetBufferRef.current;
    if (currentContent && currentScenario) {
      const stoppedMsg = {
        id: `m_stopped_${Date.now()}`,
        role: 'assistant',
        created_at: new Date().toISOString(),
        content: currentContent,
        citations: currentScenario?.citations || [],
        scenarioId: currentScenario?.id,
      };
      addMessage(stoppedMsg);
    }

    setIsThinking(false);
    setIsStreaming(false);
    setStreamingText('');
    targetBufferRef.current = '';
    currentDisplayedRef.current = '';
    abortControllerRef.current = null;
  }, [addMessage, currentScenario]);

  const handleRetry = useCallback(() => {
    if (lastUserPrompt) handleSendMessage(lastUserPrompt);
  }, [lastUserPrompt, handleSendMessage]);

  const [showTopBar, setShowTopBar] = useState(true);
  const lastScrollTopRef = useRef(0);

  const handleScroll = (e) => {
    const scrollTop = e.target.scrollTop;
    const lastScrollTop = lastScrollTopRef.current;

    // Track whether user is at the bottom (for smart auto-scroll)
    isAtBottomRef.current = checkIfAtBottom(e.target);

    // Always show immediately on any upward scroll — no threshold.
    // Only apply downward threshold to avoid hiding on tiny jitter.
    if (scrollTop < lastScrollTop) {
      // ANY upward movement → show Learning Journey immediately
      setShowTopBar(true);
      lastScrollTopRef.current = scrollTop;
      return;
    }

    if (scrollTop <= 15) {
      setShowTopBar(true);
    } else if (scrollTop - lastScrollTop > 6) {
      // Scrolling DOWN with meaningful movement → hide Learning Journey
      setShowTopBar(false);
    }

    lastScrollTopRef.current = scrollTop;
  };

  // Ensure class is always cleaned up when Chat unmounts
  useEffect(() => {
    return () => document.body.classList.remove('keyboard-open');
  }, []);

  const showEmpty = messages.length === 0;
  const canSend = inputText.trim().length > 0 && !isThinking && !isStreaming;

  // Memoize rendered message list so typing in text input doesn't re-render history
  const renderedMessages = useMemo(() => {
    return messages.map((msg, idx) => (
      <motion.div
        key={msg.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: idx === messages.length - 1 ? 0 : 0 }}
      >
        <ChatBubble message={msg} onRetry={handleRetry} />
      </motion.div>
    ));
  }, [messages, handleRetry]);

  return (
    <div className="chat-page-wrapper">
      {/* Scrollable Messages Area */}
      <main
        className={`chat-messages-area ${showEmpty ? 'empty-chat-main' : ''}`}
        id="chat-messages-area"
        ref={messagesAreaRef}
        onScroll={handleScroll}
      >
        <AnimatePresence initial={false}>
          {showEmpty ? (
            <motion.div
              key="empty"
              className="chat-empty-state"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="chat-empty-emoji">👋</div>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', fontWeight: 800 }}>
                Welcome!
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '360px', lineHeight: 1.6 }}>
                Ask your first question to begin learning from lecture materials.
                Every answer will reference a specific slide.
              </p>

              {/* Quick start prompts */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginTop: '8px' }}>
                {[
                  { label: 'What is gradient descent?', id: 'code' },
                  { label: 'Explain L1 vs L2 regularization', id: 'table' },
                  { label: 'Why does sigmoid cause vanishing gradients?', id: 'math' },
                ].map(({ label, id }) => (
                  <button
                    key={id}
                    className="topic-pill"
                    onClick={() => handleSendMessage(label, id)}
                    style={{ fontSize: '0.85rem' }}
                  >
                    💬 {label}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <>
              {renderedMessages}

              {/* Thinking dots */}
              <AnimatePresence>
                {isThinking && (
                  <motion.div
                    key="thinking"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TypingAnimation />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Live streaming bubble */}
              <AnimatePresence>
                {isStreaming && !isThinking && streamingText && (
                  <motion.div
                    key="streaming"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ChatBubble
                      message={{
                        id: 'live-stream',
                        role: 'assistant',
                        content: streamingText,
                        citations: [],
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </AnimatePresence>
        <div ref={chatBottomRef} style={{ height: '60px', width: '100%', flexShrink: 0 }} />
      </main>

      {/* Fixed Bottom Input */}
      <ChatInputBar
        onSend={handleSendMessage}
        onStop={handleStop}
        isStreaming={isStreaming}
        isThinking={isThinking}
      />
    </div>
  );
}
