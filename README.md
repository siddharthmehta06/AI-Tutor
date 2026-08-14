# CS 4780 AI Tutor — Machine Learning for Engineers

A production-grade, Apple-inspired AI Tutor frontend web application built for university students revising course lectures, asking doubts, and preparing for exams.

> 🎓 **Product Philosophy**: This application is **NOT ChatGPT**. It is an AI Tutor tailored for one university course (**CS 4780: Machine Learning for Engineers**). Every answer comes exclusively from uploaded lecture decks and professor notes, and every answer contains verifiable slide citations.

---

## 🌟 Key Features

### 1. 🏠 Home Page (Study Companion Dashboard)
- **Course Title & Instructor**: Visually dominant header identifying the university course and professor.
- **New Chat CTA**: Visually dominant card with smooth hover lift and primary call-to-action button to initiate a new query.
- **Continue Learning**: Dynamically displays current topic ("Gradient Descent & Regularization"), previous message context, and progress bar when conversation history (`conversation.json`) is loaded; hides when empty state (`conversation-empty.json`) is active.
- **Navigation Cards**: Clean 20px rounded cards for **Lecture Slides**, **Revision Hub**, and **Course Map**.
- **Recommended Next Topics**: Interactive pills generated from syllabus data to quickly launch targeted chats.

### 2. 💬 Chat Page (Lecture-Grounded Conversational Interface)
- **Sticky Header & Back Button**: Clean top bar with course title and subtitle.
- **🧭 Learning Journey Dropdown**: Expandable pill button animating **TOP → DOWN** (250ms with Framer Motion). Shows active learning concept, concept statuses (Completed - Green, In Progress - Yellow, Remaining - Grey), and animated progress fill.
- **Real-Time Token Streaming**: Simulates realistic character-by-character response generation backed by `mock-stream.mjs`. Includes an active **Stop** button to cancel generation mid-stream.
- **Typing Indicator**: Animated "Thinking..." pulse before first token arrival.
- **Rich Markdown & LaTeX Math Rendering**: Supports bold, italic, bullet lists, responsive scrollable tables, dark-themed code blocks with language badges and one-click copy buttons, and inline/block LaTeX formulas using KaTeX (`\sigma'(z)`, `\nabla_w L`).
- **📖 Citation Chips**: Interactive rounded pills (`📖 Week 2 • Slide 6`). Clicking slides in the **Lecture Viewer** drawer without navigating away.
- **Boundary & Interruption Handling**:
  - **Refusal / Out-of-Bounds Card**: Friendly 🤖 tutor card when questions exceed uploaded material.
  - **Midstream Error Recovery**: "⚠ Response interrupted" banner with a **Retry** button.

### 3. 📚 Revision Hub (Exam Notebook Workspace)
- **Clean Initial State**: Minimal initial view displaying search prompt without clutter.
- **Topic SearchBar**: Real-time topic search with autocomplete suggestions.
- **Structured Revision Workspace**:
  1. 📘 **Topic Name Header**
  2. 📖 **Quick Revision**: 3–5 bulleted recall points (no dense text walls).
  3. 📐 **Important Formula**: Formatted KaTeX equation card.
  4. 💬 **Questions You Asked**: Interactive question cards. Clicking opens a 6px backdrop-blurred **Revision Card** modal (fade + scale 95% → 100%) with short answer, equation, citation, and "Open Lecture" action.
  5. 📖 **Lecture References**: Clickable citation pills.
  6. 💡 **Continue Learning**: In-workspace doubt input that streams tutor answers directly below without leaving the Revision Hub.

### 4. 📄 Lecture Slides Explorer
- Browse original lecture decks by week (Week 1, Week 2, Week 3).
- Expandable slide cards displaying slide titles, formulas, and slide numbers.
- Direct click to open any slide in the global **Lecture Viewer**.

### 5. 🗺️ Course Map (Interactive Skill Tree)
- Visual syllabus tree mapping course topics across 3 core modules.
- Node progress badges: **Completed** (Green), **In Progress** (Yellow), **Upcoming** (Grey).
- Clicking any node navigates directly to the Revision Hub with that topic active.

### 6. 🖼️ Reusable Lecture Viewer Drawer
- Global side drawer sliding **RIGHT → LEFT** (300ms) with `rgba(0,0,0,0.35)` backdrop blur (6px).
- Displays week number, slide number, slide title, bullet points, KaTeX math formulas, figure descriptions, professor notes, and Previous/Next navigation buttons.
- Supports closing via Escape key, close button, or backdrop tap.

---

## 🛠️ Tech Stack

- **Framework**: React 18 & Vite 5
- **Routing**: `react-router-dom` v6
- **Styling**: Vanilla CSS3 (Custom Design System with CSS variables in `theme.css`) — *No Tailwind, Bootstrap, or MUI*
- **Icons**: `lucide-react`
- **Animations**: `framer-motion` (150ms–300ms Apple-inspired micro-interactions)
- **Markdown & Math**: `react-markdown`, `remark-gfm`, `rehype-katex`, `katex`, `react-syntax-highlighter`

---

## 🎨 Primary Color System & Design Rules

- **Primary Dark**: `#0D47A1` (Pressed buttons, active navigation)
- **Primary**: `#2196F3` (Buttons, icons, links, primary actions)
- **Primary Light**: `#90CAF9` (Selection, light accents)
- **Surface Accent**: `#E3F2FD` (Hover states, badges, table headers)
- **Page Background**: `#F8FAFC`
- **Card Background**: `#FFFFFF` (20px border radius, soft shadow, -2px hover lift)
- **Status Colors**: Success Green (`#10B981`), Warning Yellow (`#F59E0B`), Lecture References Orange (`#F97316`), Formula Cards Purple (`#8B5CF6`), Error Red (`#EF4444`).

---

## 📁 Project Structure

```
AiTutor/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── conversation.json
├── conversation-empty.json
├── responses.json
├── mock-stream.mjs
├── lecture-01-linear-models.json
├── lecture-02-gradient-descent.json
├── lecture-03-regularization.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   └── courseData.js         # Unified data accessors & slide search helpers
    ├── utils/
    │   └── mockStream.js         # Token streaming generator & scenario matcher
    ├── hooks/
    │   └── useCourseState.jsx    # Global course context, history toggle, drawer state
    ├── styles/
    │   ├── theme.css             # Design tokens & color system
    │   ├── global.css            # Base container layout & typography
    │   ├── components.css        # Reusable component styles
    │   └── pages.css             # Page-specific layouts
    ├── components/
    │   ├── Navbar.jsx            # Sticky header with state toggle
    │   ├── Button.jsx            # Primary, secondary, icon buttons (98% scale)
    │   ├── Card.jsx              # Reusable 20px card wrapper with hover lift
    │   ├── ChatBubble.jsx        # User/Assistant bubbles, Markdown, KaTeX, Code, Refusal
    │   ├── CitationChip.jsx      # Rounded citation pill opening LectureViewer
    │   ├── LectureViewer.jsx     # Side-drawer overlay sliding RIGHT to LEFT
    │   ├── LearningJourney.jsx   # Top-down animated dropdown pill
    │   ├── SearchBar.jsx         # Rounded 16px search input with suggestions
    │   ├── InputBox.jsx          # Fixed bottom message bar with stop/send controls
    │   ├── RevisionCard.jsx      # Centered revision modal (fade + scale)
    │   ├── QuestionCard.jsx      # Revision question card
    │   ├── FormulaCard.jsx       # Purple KaTeX formula card
    │   ├── TopicCard.jsx         # Recommended topic pill
    │   ├── LectureReference.jsx  # Citation reference helper
    │   ├── LoadingSkeleton.jsx   # Skeleton pulse animation
    │   └── TypingAnimation.jsx   # Animated "Thinking..." dots
    └── pages/
        ├── Home.jsx              # Landing dashboard
        ├── Chat.jsx              # Main chat page with streaming
        ├── RevisionHub.jsx       # Notebook-style revision workspace
        ├── LectureSlides.jsx     # Slide decks explorer
        └── CourseMap.jsx         # Syllabus skill tree
```

---

## 🚀 How to Run Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## 🧪 Testing State Toggle

You can easily toggle between **Conversation History** (`conversation.json`) and **Empty State** (`conversation-empty.json`) at any time by clicking the **"State: History / State: Empty"** pill button located in the top-right of the navigation bar.

- **State: History**: Populates chat history and reveals the "Continue Learning" section on the Home Page.
- **State: Empty**: Displays the clean welcome message on the Chat page and hides "Continue Learning" on the Home Page.
