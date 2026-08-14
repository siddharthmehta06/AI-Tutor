import React, { createContext, useContext, useState } from 'react';
import { initialConversation, findSlide } from '../data/courseData';
import responsesData from '../../responses.json';

const CourseContext = createContext(null);

// Get scenario content helper
function getScenarioText(id) {
  const s = responsesData.scenarios.find((x) => x.id === id);
  return s ? s.text : '';
}

function getScenarioCitations(id) {
  const s = responsesData.scenarios.find((x) => x.id === id);
  return s?.citations || [];
}

// Build initial sessions from real conversation data + Midterm Revision session
function buildInitialSessions(messages) {
  const midtermRevisionMessages = [
    // 1. plain
    {
      id: 'm_rev_1',
      role: 'user',
      created_at: '2026-09-22T20:15:00Z',
      content: 'What is the difference between supervised and unsupervised learning?',
    },
    {
      id: 'm_rev_2',
      role: 'assistant',
      created_at: '2026-09-22T20:15:05Z',
      content: getScenarioText('plain'),
      citations: getScenarioCitations('plain'),
    },
    // 2. code
    {
      id: 'm_rev_3',
      role: 'user',
      created_at: '2026-09-22T20:16:10Z',
      content: 'Show me how gradient descent is implemented.',
    },
    {
      id: 'm_rev_4',
      role: 'assistant',
      created_at: '2026-09-22T20:16:15Z',
      content: getScenarioText('code'),
      citations: getScenarioCitations('code'),
    },
    // 3. math
    {
      id: 'm_rev_5',
      role: 'user',
      created_at: '2026-09-22T20:17:20Z',
      content: 'Why is the sigmoid derivative at most 0.25?',
    },
    {
      id: 'm_rev_6',
      role: 'assistant',
      created_at: '2026-09-22T20:17:25Z',
      content: getScenarioText('math'),
      citations: getScenarioCitations('math'),
    },
    // 4. table
    {
      id: 'm_rev_7',
      role: 'user',
      created_at: '2026-09-22T20:18:30Z',
      content: 'Compare the regularization techniques we covered.',
    },
    {
      id: 'm_rev_8',
      role: 'assistant',
      created_at: '2026-09-22T20:18:35Z',
      content: getScenarioText('table'),
      citations: getScenarioCitations('table'),
    },
    // 5. long
    {
      id: 'm_rev_9',
      role: 'user',
      created_at: '2026-09-22T20:19:40Z',
      content: 'Explain everything about backpropagation.',
    },
    {
      id: 'm_rev_10',
      role: 'assistant',
      created_at: '2026-09-22T20:19:45Z',
      content: getScenarioText('long'),
      citations: getScenarioCitations('long'),
    },
    // 6. refusal
    {
      id: 'm_rev_11',
      role: 'user',
      created_at: '2026-09-22T20:20:50Z',
      content: 'When is the final exam?',
    },
    {
      id: 'm_rev_12',
      role: 'assistant',
      created_at: '2026-09-22T20:20:55Z',
      content: getScenarioText('refusal'),
      citations: getScenarioCitations('refusal'),
      scenarioId: 'refusal',
    },
    // 7. error-midstream
    {
      id: 'm_rev_13',
      role: 'user',
      created_at: '2026-09-22T20:22:00Z',
      content: 'Walk me through the midterm solutions.',
    },
    {
      id: 'm_rev_14',
      role: 'assistant',
      created_at: '2026-09-22T20:22:05Z',
      content: getScenarioText('error-midstream'),
      citations: getScenarioCitations('error-midstream'),
      isError: true,
      errorMessage: 'The connection to the tutor was lost.',
    },
    // 8. slow
    {
      id: 'm_rev_15',
      role: 'user',
      created_at: '2026-09-22T20:23:10Z',
      content: 'Summarise the whole course so far.',
    },
    {
      id: 'm_rev_16',
      role: 'assistant',
      created_at: '2026-09-22T20:23:15Z',
      content: getScenarioText('slow'),
      citations: getScenarioCitations('slow'),
    },
  ];

  const sessions = [
    {
      id: 'sess_001',
      title: 'Vanishing Gradient & ReLU',
      preview: "i'm stuck on problem set 2. what's the vanishing gradient problem?",
      messageCount: 6,
      timestamp: '2026-09-22T19:04:11Z',
      messages: messages.slice(0, 6),
    },
    {
      id: 'sess_002',
      title: 'L1 vs L2 Regularization',
      preview: "what's the difference between all the regularization things again, i keep mixing up l1 and l2",
      messageCount: 4,
      timestamp: '2026-09-22T19:14:20Z',
      messages: messages.slice(6, 10),
    },
    {
      id: 'sess_003',
      title: 'Overfitting & Early Stopping',
      preview: 'if the training loss keeps going down but validation loss goes up...',
      messageCount: 2,
      timestamp: '2026-09-22T19:23:08Z',
      messages: messages.slice(10),
    },
    {
      id: 'sess_004',
      title: '📚 Midterm Revision',
      preview: 'What is the difference between supervised and unsupervised learning?',
      messageCount: midtermRevisionMessages.length,
      timestamp: '2026-09-22T20:25:00Z',
      messages: midtermRevisionMessages,
    },
  ];
  return sessions;
}

export function CourseProvider({ children }) {
  const allMessages = initialConversation.messages;

  // Sessions list — each session is a past conversation
  const [sessions, setSessions] = useState(() => buildInitialSessions(allMessages));

  // Active session id (defaults to sess_004: 📚 Midterm Revision)
  const [activeSessionId, setActiveSessionId] = useState('sess_004');

  // Current messages being viewed/extended — starts with Midterm Revision messages
  const [messages, setMessages] = useState(() => {
    const s = buildInitialSessions(allMessages);
    const revSess = s.find((x) => x.id === 'sess_004');
    return revSess ? revSess.messages : allMessages;
  });

  const [selectedSlide, setSelectedSlide] = useState(null);
  const [activeRevisionTopic, setActiveRevisionTopic] = useState(null);
  // Pages can register a custom back handler; Navbar uses it instead of navigate(-1)
  const [pageBackHandler, setPageBackHandler] = useState(null);

  const hasHistory = sessions.length > 0;

  // Most recent session for the home page "continue" card
  const latestSession = sessions[sessions.length - 1] ?? null;

  // Load a specific session into the active chat
  const loadSession = (sessionId) => {
    const session = sessions.find((s) => s.id === sessionId);
    if (session) {
      setActiveSessionId(sessionId);
      setMessages(session.messages);
    }
  };

  // Continue from the latest session
  const continueLatest = () => {
    if (latestSession) {
      loadSession(latestSession.id);
    }
  };

  // Start a fresh conversation and save any current messages as a new session
  const startNewChat = () => {
    if (messages.length > 0) {
      const firstUserMsg = messages.find((m) => m.role === 'user');
      const title = firstUserMsg
        ? firstUserMsg.content.slice(0, 50)
        : 'New Conversation';
      const newSession = {
        id: `sess_${Date.now()}`,
        title,
        preview: firstUserMsg?.content ?? '',
        messageCount: messages.length,
        timestamp: new Date().toISOString(),
        messages: [...messages],
      };
      setSessions((prev) => {
        const exists = prev.find((s) => s.id === activeSessionId);
        if (exists) {
          return prev.map((s) =>
            s.id === activeSessionId ? { ...s, messages: [...messages], messageCount: messages.length } : s
          );
        }
        return [...prev, newSession];
      });
    }
    setActiveSessionId(null);
    setMessages([]);
  };

  const openLectureViewer = (lectureRef, slideNumber = 1) => {
    let slide = null;
    if (typeof lectureRef === 'object' && lectureRef.lecture) {
      slide = findSlide(lectureRef.lecture, lectureRef.slide);
    } else if (typeof lectureRef === 'string') {
      slide = findSlide(lectureRef, slideNumber);
    } else if (typeof lectureRef === 'number') {
      slide = findSlide(lectureRef, slideNumber);
    }
    if (slide) {
      setSelectedSlide(slide);
    } else {
      setSelectedSlide(findSlide(1, 1));
    }
  };

  const closeLectureViewer = () => setSelectedSlide(null);

  const addMessage = (newMessage) => {
    setMessages((prev) => {
      const updated = [...prev, newMessage];
      if (activeSessionId) {
        setSessions((prevSessions) =>
          prevSessions.map((s) =>
            s.id === activeSessionId
              ? { ...s, messages: updated, messageCount: updated.length }
              : s
          )
        );
      }
      return updated;
    });
  };

  return (
    <CourseContext.Provider
      value={{
        messages,
        setMessages,
        addMessage,
        hasHistory,
        latestSession,
        sessions,
        loadSession,
        continueLatest,
        startNewChat,
        selectedSlide,
        setSelectedSlide,
        openLectureViewer,
        closeLectureViewer,
        activeRevisionTopic,
        setActiveRevisionTopic,
        pageBackHandler,
        setPageBackHandler,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourse must be used within a CourseProvider');
  }
  return context;
}
