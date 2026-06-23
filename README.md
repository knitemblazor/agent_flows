# Upskill — Learn the new tech job market 🚀

A full upskilling platform for the modern tech job market, with structured learning
tracks **and an AI tutor powered by Claude**. Built with Next.js (App Router),
TypeScript, and Tailwind CSS.

> This repo also contains the original hands-on Jupyter notebooks
> (`Lesson_1_Student.ipynb` … `Lesson_6_Student.ipynb`) on building AI agents with
> a ReAct loop and LangGraph. They pair directly with the **AI Agents & LLM
> Engineering** track in the app.

---

## ✨ Features

- **9 career tracks** covering what employers hire for today:
  - 🧱 Software Engineering Foundations
  - 🎨 Frontend Development
  - ⚙️ Backend & APIs
  - 📊 Data & Analytics
  - 🤖 AI & Machine Learning
  - 🧠 AI Agents & LLM Engineering
  - ☁️ Cloud & DevOps
  - 🛡️ Cybersecurity Essentials
  - 🚀 Career & Job Readiness (resume, portfolio, interviews)
- **Bite-sized lessons** with Markdown content, code samples, and real-world context.
- **Quizzes** on every lesson for active recall, with instant explanations.
- **AI Tutor ("Mentor")** — a streaming chat powered by Claude that explains
  concepts, quizzes you, reviews your resume, and plans your learning path. It's
  available globally and embedded in each lesson with lesson-aware context.
- **Progress tracking** saved locally in your browser (no login required).

---

## 🛠️ Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Anthropic API key (for the AI Tutor)

```bash
cp .env.example .env.local
# then edit .env.local and set ANTHROPIC_API_KEY
```

Get a key at <https://console.anthropic.com/>. The rest of the app (tracks,
lessons, quizzes, progress) works without a key — only the AI Tutor needs it.

### 3. Run the dev server

```bash
npm run dev
```

Open <http://localhost:3000>.

---

## 🧩 How it's built

```
app/
  layout.tsx                 # shell: navbar + footer
  page.tsx                   # dashboard / landing
  tracks/page.tsx            # all tracks
  tracks/[slug]/page.tsx     # one track (modules + lessons)
  tracks/[slug]/[lesson]/    # a lesson (content, quiz, tutor, nav)
  tutor/page.tsx             # the AI tutor
  api/tutor/route.ts         # Claude-powered streaming endpoint
components/                  # Navbar, TrackCard, Quiz, TutorChat, ...
lib/
  curriculum.ts              # all tracks/modules/lessons (the content)
  types.ts                   # shared types
  progress.ts                # localStorage progress hook
```

### The AI Tutor

`app/api/tutor/route.ts` calls the Claude API with the official
[`@anthropic-ai/sdk`](https://github.com/anthropics/anthropic-sdk-typescript),
streaming the response back to the browser. The default model is
`claude-opus-4-8` (override with `TUTOR_MODEL`). The system prompt makes it a
patient, example-driven mentor scoped to the platform's subjects, and lesson
pages pass the current lesson title so answers stay in context.

---

## ➕ Adding or editing content

All learning content lives in **`lib/curriculum.ts`**. To add a lesson, add a
`Lesson` object (with `content` in Markdown and a `quiz` array) to a module.
Pages, quizzes, progress, and tutor context update automatically.

---

## 📓 The original agent notebooks

`Lesson_1`–`Lesson_6` `.ipynb` files build an AI agent from scratch (ReAct) and
with LangGraph. Open them with Jupyter alongside the **AI Agents & LLM
Engineering** track:

```bash
pip install jupyter
jupyter notebook
```

---

## 📦 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | Lint |
