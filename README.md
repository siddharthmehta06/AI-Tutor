# AI Tutor – Frontend Engineer Take-Home Assignment

An AI-powered tutor interface built for a university course, developed as part of a Frontend Engineer Intern take-home assignment.

Unlike a traditional AI chatbot, this application is designed around **learning and revision** rather than simply displaying a conversation. Alongside a chat interface, it includes dedicated learning spaces — Course Map, Lecture Viewer, Revision Hub, Learning Journey, and Chat History — to help students revisit concepts and track their progress.

---

## 🌐 Live Demo

**Live Application:** https://aitutor-three-psi.vercel.app/

**GitHub Repository:** https://github.com/siddharthmehta06/AI-Tutor

## 🎥 Demo Video

https://youtu.be/HNLI3p7TNKk

---

## Project Overview

The assignment encouraged candidates to think beyond a traditional chat application and design a genuine tutoring experience — not another ChatGPT clone.

Instead of making the chat screen the centre of the application, I built a learning dashboard offering multiple ways for students to interact with course material: revisiting past conversations, exploring how topics connect, browsing lecture content, and preparing for revision — not just asking questions one after another.

---

## Design Philosophy

A typical AI chat application stores everything as one long, continuous conversation. For studying, that approach falls short — students need to:

- revisit previous explanations
- revise important concepts
- navigate lecture material
- understand how topics connect to each other
- pick up unfinished conversations later

Instead of a single scrolling chat, this project separates learning activities into dedicated pages. The Home page acts as a dashboard from which students can continue previous conversations, start a new discussion, explore the course structure, or jump into revision.

The goal was an interface that feels calm, organised, and focused on learning — not just messaging an AI.

---

## Features

### 🏠 Home Dashboard
Central navigation hub of the app — continue previous chats, start a new conversation, jump into revision tools, or browse the course and lecture resources.

### 💬 AI Tutor Chat
A conversational interface for asking questions about the uploaded course content.

Supports:
- Streaming responses
- Markdown rendering
- Code blocks with syntax highlighting
- Mathematical expressions (KaTeX)
- Tables
- Lecture citations linked back to source material

### 🕒 Chat History
Revisit previous conversations without scrolling through one long chat thread — makes returning to a topic across multiple sessions easier.

### 🗺️ Course Map
A structured, visual overview of all lectures in the course, so students can navigate content without needing to remember individual lecture names.

### 📖 Lecture Viewer
Displays the lecture content behind citations used in tutor responses, so students can verify answers and trace where information came from.

### 📝 Revision Hub
A dedicated space for revision rather than conversation — quickly revisit important concepts instead of re-asking the same question.

### 📈 Learning Journey
Tracks learning progress across the course, giving structure to what would otherwise be scattered across many separate chat sessions.

---

## Tech Stack

- **React** – UI library
- **Vite** – build tool and dev server
- **JavaScript**
- **React Router** – client-side routing between pages
- **Framer Motion** – animations and transitions
- **React Markdown** + **Remark GFM** – rendering markdown and GitHub-flavoured content in chat
- **KaTeX** – rendering mathematical expressions
- **React Syntax Highlighter** – code block formatting
- **CSS** – styling

---

## How Streaming Works

Since no real backend or AI model is used, the tutor's responses are simulated using mock data and a chunked streaming implementation — response text is revealed incrementally to mimic how a real LLM streams tokens, giving the chat interface a realistic, live feel without requiring an actual model call.

*(Update this section with the specific mechanism you used — e.g. `setInterval`/`setTimeout` chunking, async generators, etc. — once finalised.)*

---

## Project Structure

```
src/
│
├── components/     # Reusable UI components (chat bubbles, nav, cards, etc.)
├── pages/           # Route-level pages (Home, Chat, Course Map, Revision Hub, etc.)
├── hooks/           # Custom React hooks
├── styles/          # Global and component-level CSS
├── utils/           # Helper functions
├── data/            # Mock lecture and conversation data
│
public/               # Static assets

package.json
vite.config.js
```

*(Feel free to expand this if any folder has meaningful subfolder structure worth showing.)*

---

## Getting Started

Clone the repository:

```bash
git clone [add GitHub repo link here]
```

Move into the project directory:

```bash
cd AI-Tutor
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

---

## Design Decisions

The assignment specifically asked candidates to think beyond a traditional AI chat interface. A few decisions that came out of that:

**Home Dashboard over direct chat entry** — Users land on a dashboard highlighting different learning activities instead of dropping straight into a conversation, reinforcing that this is a learning tool first.

**Dedicated learning pages** — Revision, lecture browsing, progress tracking, and chat history live on separate screens rather than being crammed into the chat interface, keeping each experience focused.

**Lecture citations** — Tutor responses link back to source lecture material, reinforcing trust and letting students verify what they're being told.

**Minimal interface** — The UI deliberately avoids unnecessary controls, keeping focus on learning rather than on the tool itself.

---

## What I Deliberately Left Out

Given the scope and frontend-focused nature of the assignment, the following were intentionally not implemented:

- Backend integration
- Authentication
- User accounts
- Database
- Persistent chat history
- A real AI model
- Cloud synchronisation

The application relies on the provided mock data and streaming implementation, as specified in the assignment.

---

## Known Limitations

- Responses are based on mock data, not a real model.
- Conversations are not permanently stored — refreshing resets state.
- Authentication is not implemented.
- The tutor cannot answer questions outside the provided lecture content.
- No backend or database integration.

These were conscious trade-offs to keep focus on the frontend experience within the assignment's recommended time.

---

## Future Improvements

With more time, I'd want to add:

- Backend integration
- User authentication
- Persistent chat history
- Lecture search
- Bookmarking important explanations
- Personalised revision recommendations
- Progress tracking across multiple courses
- Dark mode
- Offline support

---

## Acknowledgements

This project was developed as part of the **Frontend Engineer Intern Take-Home Assignment**. The lecture data, conversation structure, and mock streaming endpoint were used as provided in the assignment brief.
