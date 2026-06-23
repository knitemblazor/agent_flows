import type { Track } from "./types";

/**
 * The full curriculum. Tracks → modules → lessons.
 * Lesson `content` is Markdown (rendered with react-markdown + remark-gfm).
 * Keep lessons focused; the AI Tutor fills in depth on demand.
 */
export const TRACKS: Track[] = [
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "foundations",
    title: "Software Engineering Foundations",
    tagline: "The mental models every engineer needs.",
    description:
      "How computers run code, how to think in data structures and algorithms, version control, and the habits that separate hobbyists from professionals.",
    icon: "🧱",
    accent: "from-slate-500 to-slate-700",
    level: "Beginner",
    roles: ["Software Engineer", "QA Engineer", "Technical Support"],
    modules: [
      {
        title: "How software actually works",
        lessons: [
          {
            slug: "what-happens-when-code-runs",
            title: "What happens when code runs",
            summary: "From source code to a running process.",
            minutes: 12,
            content: `## The journey of a program

When you write code, the machine can't run it directly. A few things happen first:

1. **Source code** — what you type (e.g. \`main.py\`, \`app.ts\`).
2. **Translation** — either *compiled* ahead of time (Go, Rust, C) or *interpreted / JIT-compiled* at runtime (Python, JavaScript).
3. **A process** — the OS loads your program into memory and gives it a slice of CPU time.

### Compiled vs interpreted

| | Compiled | Interpreted |
|---|---|---|
| Speed | Usually faster | Usually slower |
| Feedback loop | Slower (build step) | Instant |
| Examples | Go, Rust, C++ | Python, Ruby |

> Most "interpreted" languages today actually use a **JIT** (just-in-time) compiler under the hood, so the line is blurry.

### Memory: the stack and the heap

- The **stack** holds local variables and function call frames. Fast, automatically cleaned up.
- The **heap** holds long-lived objects you allocate. Flexible, but you (or a garbage collector) must manage it.

\`\`\`python
def greet(name):       # 'name' lives on the stack
    user = {"name": name}  # the dict lives on the heap
    return user
\`\`\`

Understanding this explains *why* recursion can overflow the stack, and *why* large objects can cause memory pressure.`,
            quiz: [
              {
                question: "Which best describes a JIT compiler?",
                options: [
                  "It translates code to machine code before the program is shipped",
                  "It compiles parts of the program to machine code while the program runs",
                  "It only checks code for syntax errors",
                  "It is another name for an interpreter that never compiles",
                ],
                answerIndex: 1,
                explanation:
                  "A JIT (just-in-time) compiler compiles hot paths to native machine code during execution, blending interpretation and compilation.",
              },
              {
                question: "Local variables in a function are typically stored on the…",
                options: ["heap", "stack", "disk", "network"],
                answerIndex: 1,
                explanation:
                  "Function call frames and their local variables live on the stack, which is cleaned up automatically when the function returns.",
              },
            ],
          },
          {
            slug: "data-structures-you-must-know",
            title: "Data structures you must know",
            summary: "Arrays, maps, sets, stacks, queues — and when to reach for each.",
            minutes: 15,
            content: `## Pick the right container

Choosing the right data structure is often the difference between fast and slow code.

### The core four

- **Array / List** — ordered, index access in O(1), search O(n). Great default.
- **Hash map / Dictionary** — key → value, average O(1) lookup. Your go-to for "find by id".
- **Set** — unique membership, O(1) "is this present?".
- **Stack & Queue** — LIFO and FIFO ordering for processing work.

\`\`\`python
# Counting word frequency — a hash map is perfect
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
\`\`\`

### Big-O in one minute

Big-O describes how cost grows as input grows:

- **O(1)** — constant (hash lookup)
- **O(log n)** — halving each step (binary search)
- **O(n)** — linear (scan a list)
- **O(n²)** — nested loops over the same data — avoid on large inputs

> Rule of thumb: if you're writing a loop *inside* a loop over the same data, ask whether a hash map could make it O(n) instead of O(n²).`,
            quiz: [
              {
                question:
                  "You need to check whether a username already exists, millions of times. Which structure fits best?",
                options: ["A sorted array", "A set / hash set", "A queue", "A stack"],
                answerIndex: 1,
                explanation:
                  "A hash set gives average O(1) membership checks, ideal for repeated existence lookups.",
              },
            ],
          },
        ],
      },
      {
        title: "Professional habits",
        lessons: [
          {
            slug: "git-and-version-control",
            title: "Git & version control",
            summary: "Branches, commits, pull requests, and not losing your work.",
            minutes: 14,
            content: `## Git is your time machine

Version control records *snapshots* of your project so you can experiment fearlessly.

### The everyday loop

\`\`\`bash
git checkout -b feature/login   # branch off
# ... make changes ...
git add .
git commit -m "Add login form"
git push -u origin feature/login
# open a Pull Request for review
\`\`\`

### Concepts that matter

- **Commit** — a snapshot + a message explaining *why*.
- **Branch** — an independent line of work.
- **Pull Request (PR)** — propose merging your branch; where code review happens.
- **Merge conflict** — two changes touched the same lines; Git asks you to choose.

### Good commit messages

\`\`\`
feat: add password reset flow
fix: prevent double-submit on checkout
docs: explain env setup in README
\`\`\`

> Write the message for the teammate (or future you) who runs \`git log\` at 2am trying to understand what changed.`,
            quiz: [
              {
                question: "What is the main purpose of a Pull Request?",
                options: [
                  "To permanently delete a branch",
                  "To propose and review changes before merging them",
                  "To compile the code",
                  "To deploy directly to production",
                ],
                answerIndex: 1,
                explanation:
                  "A PR is where proposed changes are discussed and reviewed before being merged into the main branch.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "frontend",
    title: "Frontend Development",
    tagline: "Build interfaces people love to use.",
    description:
      "HTML, CSS, and JavaScript fundamentals leading into React and modern component-driven UI, accessibility, and performance.",
    icon: "🎨",
    accent: "from-pink-500 to-rose-600",
    level: "Beginner",
    roles: ["Frontend Engineer", "UI Developer", "Full-Stack Engineer"],
    modules: [
      {
        title: "The web platform",
        lessons: [
          {
            slug: "html-css-mental-model",
            title: "HTML & CSS mental model",
            summary: "Structure with HTML, style with CSS, think in the box model.",
            minutes: 13,
            content: `## Structure and style are separate jobs

- **HTML** describes *what* content is (a heading, a list, a button).
- **CSS** describes *how* it looks (color, spacing, layout).

\`\`\`html
<button class="btn-primary">Sign up</button>
\`\`\`

\`\`\`css
.btn-primary {
  padding: 0.5rem 1rem;
  background: #1d57f5;
  color: white;
  border-radius: 8px;
}
\`\`\`

### The box model

Every element is a box with **content → padding → border → margin** (inside out). Most layout confusion comes from forgetting that padding and border add to an element's size — unless you set:

\`\`\`css
* { box-sizing: border-box; }
\`\`\`

### Modern layout

- **Flexbox** — one-dimensional layouts (a row of buttons, a nav bar).
- **Grid** — two-dimensional layouts (page templates, card galleries).

> Use semantic HTML (\`<nav>\`, \`<main>\`, \`<button>\`) — it's better for accessibility and SEO than \`<div>\` soup.`,
            quiz: [
              {
                question: "What does `box-sizing: border-box` do?",
                options: [
                  "Removes all padding and borders",
                  "Makes width/height include padding and border instead of adding to them",
                  "Centers the element",
                  "Hides the element's overflow",
                ],
                answerIndex: 1,
                explanation:
                  "With border-box, the declared width includes content + padding + border, which makes sizing predictable.",
              },
            ],
          },
          {
            slug: "javascript-essentials",
            title: "JavaScript essentials",
            summary: "Variables, functions, async, and the DOM.",
            minutes: 16,
            content: `## JavaScript runs the web

### Values and functions

\`\`\`js
const name = "Ada";              // prefer const; use let when reassigning
const double = (n) => n * 2;     // arrow function
const users = ["a", "b"].map(double); // array methods are everywhere
\`\`\`

### Asynchronous code

The browser does things that take time (network requests). \`async/await\` keeps that readable:

\`\`\`js
async function loadUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error("Request failed");
  return res.json();
}
\`\`\`

### The DOM

The DOM is the live tree of your page. Modern frameworks (React) let you *describe* the UI and they update the DOM for you — but knowing it exists helps you debug.

> Learn the array methods \`map\`, \`filter\`, \`reduce\` early — they show up in every React codebase.`,
            quiz: [
              {
                question: "What does `await` do inside an async function?",
                options: [
                  "Blocks the entire browser until the promise resolves",
                  "Pauses that function until the promise resolves, without freezing the page",
                  "Converts a synchronous call into a callback",
                  "Cancels the network request",
                ],
                answerIndex: 1,
                explanation:
                  "await suspends the async function (not the whole thread) until the awaited promise settles, then resumes.",
              },
            ],
          },
        ],
      },
      {
        title: "Building with React",
        lessons: [
          {
            slug: "thinking-in-components",
            title: "Thinking in components",
            summary: "Props, state, and composing UI from small pieces.",
            minutes: 15,
            content: `## UI = function of state

React's core idea: your UI is a *function* of data. Change the data, the UI re-renders.

\`\`\`jsx
function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
\`\`\`

### Props vs state

- **Props** — data passed *into* a component from its parent (read-only).
- **State** — data a component *owns* and can change (\`useState\`).

### Composition

Build big UIs from small, reusable components:

\`\`\`jsx
<Page>
  <Header />
  <ProductList products={products} />
  <Footer />
</Page>
\`\`\`

> When a component gets large or does many things, that's a signal to split it. Small components are easier to test and reuse.`,
            quiz: [
              {
                question: "What is the difference between props and state?",
                options: [
                  "Props are mutable; state is read-only",
                  "Props are passed in by a parent; state is owned and managed by the component",
                  "They are identical",
                  "State can only hold strings",
                ],
                answerIndex: 1,
                explanation:
                  "Props flow down from a parent and are read-only inside the child; state is local and changeable via setters like useState.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "backend",
    title: "Backend & APIs",
    tagline: "Power apps with servers, databases, and APIs.",
    description:
      "Design and build the server side: HTTP, REST, authentication, relational vs NoSQL databases, and writing APIs that scale.",
    icon: "⚙️",
    accent: "from-emerald-500 to-teal-700",
    level: "Intermediate",
    roles: ["Backend Engineer", "API Developer", "Full-Stack Engineer"],
    modules: [
      {
        title: "Talking over HTTP",
        lessons: [
          {
            slug: "http-and-rest",
            title: "HTTP & REST APIs",
            summary: "Requests, responses, status codes, and resource design.",
            minutes: 14,
            content: `## The request/response cycle

A client (browser, app) sends an **HTTP request**; a server returns an **HTTP response**.

\`\`\`http
GET /api/users/42 HTTP/1.1
Host: example.com
Authorization: Bearer <token>
\`\`\`

\`\`\`json
200 OK
{ "id": 42, "name": "Grace Hopper" }
\`\`\`

### REST in one screen

REST models your app as **resources** (nouns) acted on by **HTTP methods** (verbs):

| Method | Meaning | Example |
|---|---|---|
| GET | read | \`GET /users\` |
| POST | create | \`POST /users\` |
| PUT/PATCH | update | \`PATCH /users/42\` |
| DELETE | remove | \`DELETE /users/42\` |

### Status codes worth memorizing

- **2xx** success (200 OK, 201 Created)
- **4xx** client error (400 bad input, 401 unauthenticated, 403 forbidden, 404 not found)
- **5xx** server error (500 something broke)

> Return the most specific status code you can. \`401\` vs \`403\` vs \`404\` tells the client exactly what to do.`,
            quiz: [
              {
                question: "A user is logged in but tries to access an admin-only page. Which status fits best?",
                options: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "200 OK"],
                answerIndex: 1,
                explanation:
                  "401 means 'not authenticated', while 403 means 'authenticated but not allowed' — the right answer here.",
              },
            ],
          },
          {
            slug: "auth-basics",
            title: "Authentication basics",
            summary: "Sessions, tokens (JWT), and password hashing done right.",
            minutes: 15,
            content: `## Who are you, and what can you do?

- **Authentication** = *who* you are (login).
- **Authorization** = *what* you're allowed to do (permissions).

### Never store plain passwords

Hash them with a slow, salted algorithm like **bcrypt** or **argon2**:

\`\`\`js
import bcrypt from "bcryptjs";
const hash = await bcrypt.hash(password, 12); // store this, never the password
const ok = await bcrypt.compare(attempt, hash);
\`\`\`

### Sessions vs tokens

- **Session cookies** — server stores a session; browser holds an opaque cookie. Simple, easy to revoke.
- **JWT (JSON Web Token)** — a signed token the client carries. Stateless and great for APIs, but harder to revoke before expiry.

> Security rule #1: never roll your own crypto, and never log secrets, tokens, or passwords.`,
            quiz: [
              {
                question: "Why hash passwords with bcrypt instead of a fast hash like MD5?",
                options: [
                  "bcrypt is faster",
                  "bcrypt is deliberately slow and salted, making brute-force attacks far harder",
                  "MD5 cannot store long strings",
                  "bcrypt encrypts and can be decrypted",
                ],
                answerIndex: 1,
                explanation:
                  "bcrypt is intentionally slow and uses a per-password salt, which dramatically increases the cost of cracking leaked hashes.",
              },
            ],
          },
        ],
      },
      {
        title: "Storing data",
        lessons: [
          {
            slug: "sql-vs-nosql",
            title: "SQL vs NoSQL",
            summary: "Relational tables vs document stores — choosing a database.",
            minutes: 13,
            content: `## Two big families

### Relational (SQL) — Postgres, MySQL

Data lives in **tables** with fixed columns and **relationships** between them. You query with SQL:

\`\`\`sql
SELECT u.name, COUNT(o.id) AS orders
FROM users u
JOIN orders o ON o.user_id = u.id
GROUP BY u.name;
\`\`\`

Strengths: data integrity, complex queries, transactions.

### Document / NoSQL — MongoDB, DynamoDB

Data lives as flexible **documents** (JSON-like). No fixed schema.

\`\`\`json
{ "_id": 1, "name": "Ada", "tags": ["admin", "beta"] }
\`\`\`

Strengths: flexible shape, horizontal scaling, fast simple reads.

### How to choose

- Lots of relationships & reporting → **SQL** (start here for most apps).
- Rapidly changing shape, huge scale, simple access patterns → **NoSQL**.

> "Postgres until you have a reason not to" is a defensible default for most products.`,
            quiz: [
              {
                question: "Which is a strength of relational (SQL) databases?",
                options: [
                  "No schema needed",
                  "Strong support for relationships, joins, and transactions",
                  "Impossible to query",
                  "They cannot enforce data integrity",
                ],
                answerIndex: 1,
                explanation:
                  "Relational databases excel at modeling relationships, running joins, and guaranteeing consistency via transactions.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "data",
    title: "Data & Analytics",
    tagline: "Turn raw data into decisions.",
    description:
      "SQL for analytics, working with data in Python (pandas), statistics fundamentals, and communicating insights through visualization.",
    icon: "📊",
    accent: "from-amber-500 to-orange-600",
    level: "Beginner",
    roles: ["Data Analyst", "Data Scientist", "Analytics Engineer"],
    modules: [
      {
        title: "Working with data",
        lessons: [
          {
            slug: "sql-for-analytics",
            title: "SQL for analytics",
            summary: "SELECT, WHERE, GROUP BY, and aggregations.",
            minutes: 14,
            content: `## The language of data

SQL is the single highest-leverage skill for anyone working with data.

\`\`\`sql
SELECT
  country,
  COUNT(*)        AS users,
  AVG(age)        AS avg_age
FROM users
WHERE signup_date >= '2024-01-01'
GROUP BY country
ORDER BY users DESC
LIMIT 10;
\`\`\`

### The mental order

SQL reads top-down but *executes* roughly like this:

1. \`FROM\` — pick the table(s)
2. \`WHERE\` — filter rows
3. \`GROUP BY\` — bucket rows
4. \`SELECT\` / aggregates — compute per bucket
5. \`ORDER BY\` / \`LIMIT\` — sort and trim

> A common bug: trying to filter an *aggregate* with \`WHERE\`. Use \`HAVING\` for conditions on grouped results (e.g. \`HAVING COUNT(*) > 100\`).`,
            quiz: [
              {
                question: "You want only countries with more than 100 users. Which clause do you use?",
                options: ["WHERE COUNT(*) > 100", "HAVING COUNT(*) > 100", "ORDER BY COUNT(*)", "LIMIT 100"],
                answerIndex: 1,
                explanation:
                  "WHERE filters individual rows before grouping; HAVING filters groups after aggregation.",
              },
            ],
          },
          {
            slug: "pandas-intro",
            title: "Data wrangling with pandas",
            summary: "Load, clean, and summarize data in Python.",
            minutes: 15,
            content: `## pandas: spreadsheets in code

\`\`\`python
import pandas as pd

df = pd.read_csv("sales.csv")
df = df.dropna(subset=["amount"])          # clean
top = (df[df.region == "EU"]               # filter
         .groupby("product")["amount"]     # group
         .sum()                            # aggregate
         .sort_values(ascending=False)
         .head(10))
print(top)
\`\`\`

### The 80% you'll use daily

- \`read_csv\` / \`read_parquet\` — load data
- \`df[df.col > x]\` — filter rows
- \`groupby(...).agg(...)\` — summarize
- \`merge(...)\` — join two DataFrames
- \`fillna\` / \`dropna\` — handle missing values

> Real-world data is messy. Expect to spend most of your time *cleaning* before any analysis.`,
            quiz: [
              {
                question: "In pandas, which operation summarizes values per category?",
                options: ["df.head()", "df.groupby(...).sum()", "df.dropna()", "df.read_csv()"],
                answerIndex: 1,
                explanation:
                  "groupby buckets rows by a key, and an aggregation like sum() collapses each bucket into one summary value.",
              },
            ],
          },
        ],
      },
      {
        title: "Making sense of numbers",
        lessons: [
          {
            slug: "stats-fundamentals",
            title: "Statistics fundamentals",
            summary: "Mean vs median, distributions, and avoiding misleading averages.",
            minutes: 12,
            content: `## Describe before you decide

### Center

- **Mean** — the average. Sensitive to outliers.
- **Median** — the middle value. Robust to outliers.

If a few billionaires walk into a café, the *mean* income skyrockets but the *median* barely moves. For skewed data (income, response times), prefer the median.

### Spread

- **Standard deviation** — how spread out values are.
- **Percentiles** — "p95 latency = 320ms" means 95% of requests were faster than that.

### Correlation ≠ causation

Two things moving together doesn't mean one causes the other. Always ask: could a third factor explain both?

> When someone shows you "the average", ask about the *distribution*. Averages hide bimodal data and outliers.`,
            quiz: [
              {
                question: "Your API latency data has a few huge spikes. Which gives a more representative 'typical' value?",
                options: ["Mean", "Median", "Maximum", "Sum"],
                answerIndex: 1,
                explanation:
                  "The median is robust to outliers, so it better represents the typical latency when a few requests spike.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "ai-ml",
    title: "AI & Machine Learning",
    tagline: "Understand the models reshaping every industry.",
    description:
      "What machine learning is, how models learn, the rise of neural networks and transformers, and how large language models work.",
    icon: "🤖",
    accent: "from-violet-500 to-purple-700",
    level: "Intermediate",
    roles: ["ML Engineer", "Data Scientist", "AI Product Engineer"],
    modules: [
      {
        title: "How machines learn",
        lessons: [
          {
            slug: "what-is-ml",
            title: "What is machine learning?",
            summary: "Learning patterns from data instead of hand-coding rules.",
            minutes: 13,
            content: `## Rules vs learning

Traditional programming: **you write the rules**, the computer applies them.

Machine learning: **you show examples**, the computer learns the rules.

### Three families

- **Supervised** — learn from labeled examples (spam / not spam). Most common in industry.
- **Unsupervised** — find structure without labels (clustering customers).
- **Reinforcement** — learn by trial and reward (game-playing, robotics).

### The supervised loop

1. Collect labeled data → split into **train / validation / test**.
2. Train a model to minimize error on the training set.
3. Check it on data it *hasn't seen* (validation/test).

### Overfitting: the #1 trap

A model that memorizes the training data but fails on new data is **overfitting**. That's why we always evaluate on held-out data.

> "Garbage in, garbage out" is doubly true in ML — data quality beats model cleverness most of the time.`,
            quiz: [
              {
                question: "A model scores 99% on training data but 60% on new data. What's happening?",
                options: ["Underfitting", "Overfitting", "Perfect generalization", "A data leak into the test set"],
                answerIndex: 1,
                explanation:
                  "High training accuracy with low test accuracy is the classic signature of overfitting — memorizing instead of generalizing.",
              },
            ],
          },
          {
            slug: "neural-nets-and-transformers",
            title: "Neural nets & transformers",
            summary: "From neurons to the architecture behind modern AI.",
            minutes: 16,
            content: `## Stacking simple parts

A **neural network** is layers of simple units ("neurons"). Each unit multiplies inputs by weights, adds them up, and applies a non-linear function. Training adjusts the weights to reduce error (via **gradient descent** and **backpropagation**).

### Why transformers changed everything

The **transformer** (2017, "Attention is All You Need") introduced **attention** — letting the model weigh how much each token should pay attention to every other token. This unlocked:

- Massive parallel training
- Long-range understanding of context
- The scaling that produced LLMs

### Tokens

LLMs don't see words — they see **tokens** (chunks of text). "tokenization" → roughly \`["token", "ization"]\`. This is why model pricing and limits are measured in tokens.

> You don't need to derive backprop to build great AI products — but knowing *attention* and *tokens* exist will make you far more effective with LLMs.`,
            quiz: [
              {
                question: "What key mechanism did the transformer architecture introduce?",
                options: [
                  "Recurrence over time steps",
                  "Attention, weighing the relationship between all tokens",
                  "Manual feature engineering",
                  "Decision trees",
                ],
                answerIndex: 1,
                explanation:
                  "Self-attention lets every token attend to every other token, which is the core innovation of transformers.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "ai-agents",
    title: "AI Agents & LLM Engineering",
    tagline: "Build apps and agents on top of LLMs.",
    description:
      "The fastest-growing skill set in tech: prompting, the API, tool use, RAG, and building autonomous agents. Pairs with the hands-on notebooks in this repo.",
    icon: "🧠",
    accent: "from-brand-500 to-indigo-700",
    level: "Intermediate",
    roles: ["AI Engineer", "LLM Application Developer", "Agent Engineer"],
    modules: [
      {
        title: "Working with LLMs",
        lessons: [
          {
            slug: "prompting-fundamentals",
            title: "Prompt engineering fundamentals",
            summary: "Get reliable output from language models.",
            minutes: 14,
            content: `## Prompts are programs in natural language

Small changes in how you ask produce big changes in what you get.

### Principles that work

1. **Be specific about the task and the format.** "Return JSON with keys \`title\` and \`summary\`."
2. **Give examples** (few-shot) when the format matters.
3. **Give the model a role.** "You are a senior code reviewer."
4. **Let it think** for hard problems — ask for reasoning, or use a thinking-enabled model.

### A structured prompt

\`\`\`
You are an expert technical writer.
Task: Summarize the text below in 3 bullet points.
Constraints: Plain language, no jargon.
Text: """ ... """
\`\`\`

### Common failure modes

- Vague instructions → vague output.
- Asking for too many things at once → it drops some.
- No format spec → unparseable output.

> Treat prompting like API design: clear inputs, an explicit output contract, and examples.`,
            quiz: [
              {
                question: "You need machine-parseable output from an LLM. What helps most?",
                options: [
                  "Asking politely",
                  "Specifying the exact output format (e.g. a JSON schema) and giving an example",
                  "Making the prompt as short as possible",
                  "Increasing the temperature",
                ],
                answerIndex: 1,
                explanation:
                  "Explicitly specifying the output format (and ideally a schema or example) is the most reliable way to get structured, parseable output.",
              },
            ],
          },
          {
            slug: "the-api-and-tool-use",
            title: "The API & tool use",
            summary: "Calling the model programmatically and giving it tools.",
            minutes: 16,
            content: `## From chat box to product

To build apps, you call the model via an **API**. Here's a minimal call with the Anthropic SDK (the same SDK that powers this site's AI Tutor):

\`\`\`ts
import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic();

const res = await client.messages.create({
  model: "claude-opus-4-8",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Explain RAG in two sentences." }],
});
\`\`\`

### Tool use (function calling)

Models can't access your database or the internet by themselves. **Tools** let the model *request* an action; your code runs it and returns the result:

1. You describe available tools (name, description, input schema).
2. The model replies with a \`tool_use\` request.
3. Your code executes it and returns a \`tool_result\`.
4. The model continues with the new information.

This loop is the foundation of **agents**.

> The notebooks in this repository (\`Lesson_1\`–\`Lesson_6\`) walk through building a ReAct agent and using LangGraph — open them alongside this lesson.`,
            quiz: [
              {
                question: "In tool use, who actually executes the tool the model requests?",
                options: [
                  "The model runs it internally",
                  "Your application code runs it and returns the result to the model",
                  "The user runs it manually",
                  "Nobody — it's simulated",
                ],
                answerIndex: 1,
                explanation:
                  "The model only *requests* a tool call; your code executes it and feeds the result back, then the model continues.",
              },
            ],
          },
        ],
      },
      {
        title: "Building agents",
        lessons: [
          {
            slug: "rag-and-agents",
            title: "RAG & autonomous agents",
            summary: "Ground models in your data and let them act in loops.",
            minutes: 17,
            content: `## Two patterns that power most AI apps

### RAG (Retrieval-Augmented Generation)

LLMs don't know your private docs and have a knowledge cutoff. RAG fixes both:

1. **Embed** your documents into vectors and store them in a vector database.
2. On a question, **retrieve** the most relevant chunks.
3. **Augment** the prompt with those chunks, then generate the answer.

This grounds answers in real sources and reduces hallucination.

### Agents

An **agent** is an LLM in a loop with tools and a goal:

\`\`\`
while not done:
    decide next action (LLM)
    take action (tool)
    observe result
\`\`\`

This is the **ReAct** pattern (Reason + Act). Frameworks like **LangGraph** help you build reliable, stateful agent loops with retries and branching — exactly what the Lesson 2+ notebooks in this repo demonstrate.

> Start simple: a single well-designed tool + a tight loop beats an over-engineered agent. Add autonomy only when the task genuinely needs it.`,
            quiz: [
              {
                question: "What problem does RAG primarily solve?",
                options: [
                  "Making the model respond faster",
                  "Grounding answers in your own/up-to-date data to reduce hallucination",
                  "Reducing the number of tokens in a prompt",
                  "Training a model from scratch",
                ],
                answerIndex: 1,
                explanation:
                  "RAG retrieves relevant documents at query time and feeds them to the model, grounding responses in real, current sources.",
              },
              {
                question: "The ReAct agent pattern alternates between…",
                options: [
                  "Reading and writing files",
                  "Reasoning and acting (taking tool actions, observing results) in a loop",
                  "Reviewing and committing code",
                  "Recording and replaying sessions",
                ],
                answerIndex: 1,
                explanation:
                  "ReAct = Reason + Act: the model reasons about the next step, takes an action via a tool, observes the result, and repeats.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    tagline: "Ship and run software reliably.",
    description:
      "Containers, CI/CD, the cloud, and infrastructure as code — the operational skills that make you valuable to any engineering team.",
    icon: "☁️",
    accent: "from-cyan-500 to-blue-700",
    level: "Intermediate",
    roles: ["DevOps Engineer", "Platform Engineer", "Site Reliability Engineer"],
    modules: [
      {
        title: "Packaging & shipping",
        lessons: [
          {
            slug: "containers-and-docker",
            title: "Containers & Docker",
            summary: "Package an app so it runs the same everywhere.",
            minutes: 14,
            content: `## "It works on my machine" — solved

A **container** packages your app *and* its dependencies into one portable unit that runs the same on your laptop, a teammate's, and production.

\`\`\`dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npm", "start"]
\`\`\`

\`\`\`bash
docker build -t myapp .
docker run -p 3000:3000 myapp
\`\`\`

### Container vs VM

A **VM** virtualizes a whole machine (heavy). A **container** shares the host OS kernel and isolates just your app (light, fast to start).

### Orchestration

When you have many containers, **Kubernetes** schedules, scales, and heals them across a cluster. You don't need it for a hobby project, but it's everywhere at scale.

> Keep images small (alpine bases, multi-stage builds) — smaller images deploy faster and have a smaller attack surface.`,
            quiz: [
              {
                question: "What is the main advantage of containers over VMs?",
                options: [
                  "They virtualize the entire hardware",
                  "They are lightweight and start fast by sharing the host OS kernel",
                  "They cannot be moved between machines",
                  "They require no configuration",
                ],
                answerIndex: 1,
                explanation:
                  "Containers share the host kernel and isolate only the app, making them far lighter and faster to start than full VMs.",
              },
            ],
          },
          {
            slug: "cicd-pipelines",
            title: "CI/CD pipelines",
            summary: "Automate testing and deployment.",
            minutes: 13,
            content: `## Automate the boring, risky parts

- **CI (Continuous Integration)** — every push runs tests and checks automatically.
- **CD (Continuous Delivery/Deployment)** — passing builds are deployed automatically (or one click away).

\`\`\`yaml
# A minimal GitHub Actions workflow
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test
\`\`\`

### Why it matters

- Catches bugs before they reach users.
- Makes deploys boring and frequent (a good thing).
- Encodes your team's quality bar as code.

> This repo already has an \`azure-pipelines.yml\` starter — a great place to add a build/test step as you learn.`,
            quiz: [
              {
                question: "What does the 'CI' in CI/CD primarily automate?",
                options: [
                  "Writing the code for you",
                  "Running tests and checks on every change",
                  "Designing the UI",
                  "Provisioning servers manually",
                ],
                answerIndex: 1,
                explanation:
                  "Continuous Integration automatically builds and tests every change, catching problems early.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "security",
    title: "Cybersecurity Essentials",
    tagline: "Build software attackers can't easily break.",
    description:
      "Core security thinking every engineer needs: the OWASP Top 10, secure handling of secrets, and a defensive mindset.",
    icon: "🛡️",
    accent: "from-red-500 to-rose-700",
    level: "Beginner",
    roles: ["Security Engineer", "Software Engineer", "DevSecOps"],
    modules: [
      {
        title: "Thinking like a defender",
        lessons: [
          {
            slug: "owasp-top-10",
            title: "The OWASP Top 10",
            summary: "The most common web vulnerabilities and how to avoid them.",
            minutes: 15,
            content: `## Know the common attacks

The **OWASP Top 10** is the industry list of the most critical web app risks. A few you'll meet constantly:

### Injection (e.g. SQL injection)

Never build queries by string concatenation:

\`\`\`js
// ❌ Vulnerable
db.query("SELECT * FROM users WHERE name = '" + name + "'");
// ✅ Parameterized — the input can't change the query structure
db.query("SELECT * FROM users WHERE name = $1", [name]);
\`\`\`

### Broken access control

The #1 risk: users accessing data/actions they shouldn't. Always check authorization **on the server**, for every request — never trust the client.

### Cross-Site Scripting (XSS)

Untrusted input rendered as HTML can run attacker scripts. Escape output; frameworks like React do this by default (avoid \`dangerouslySetInnerHTML\`).

> The defensive mindset: **never trust input**, validate on the server, and apply least privilege everywhere.`,
            quiz: [
              {
                question: "What is the correct defense against SQL injection?",
                options: [
                  "Hiding the database URL",
                  "Using parameterized queries / prepared statements",
                  "Renaming your tables",
                  "Trusting only logged-in users' input",
                ],
                answerIndex: 1,
                explanation:
                  "Parameterized queries separate code from data so user input can never alter the query structure.",
              },
            ],
          },
          {
            slug: "secrets-and-hygiene",
            title: "Secrets & security hygiene",
            summary: "Handle API keys, passwords, and tokens safely.",
            minutes: 11,
            content: `## Don't leak the keys to the kingdom

### Keep secrets out of code

- Never commit API keys, passwords, or tokens to Git.
- Use environment variables and a \`.env\` file that is **git-ignored** (this project's \`.gitignore\` already excludes \`.env\`).
- In production, use a secrets manager (AWS Secrets Manager, Vault, your platform's env vars).

\`\`\`bash
# .env.local  (never committed)
ANTHROPIC_API_KEY=sk-ant-...
\`\`\`

### If a secret leaks

Rotate it immediately — assume it's compromised the moment it hits a public repo or a log.

### Everyday hygiene

- Keep dependencies updated (\`npm audit\`, Dependabot).
- Use HTTPS everywhere.
- Apply least privilege to keys and database users.

> Security isn't a feature you add at the end — it's a habit you apply on every commit.`,
            quiz: [
              {
                question: "You accidentally pushed an API key to a public GitHub repo. What's the first thing to do?",
                options: [
                  "Delete the commit and assume it's fine",
                  "Rotate (revoke and reissue) the key immediately",
                  "Make the repo private",
                  "Add it to .gitignore",
                ],
                answerIndex: 1,
                explanation:
                  "Once a secret is public, it must be considered compromised. Rotating it is the only safe response — deleting the commit isn't enough because it may already be cloned or indexed.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "career",
    title: "Career & Job Readiness",
    tagline: "Land the role, not just the skills.",
    description:
      "Build a portfolio that gets noticed, write a resume that passes screening, and prepare for technical and behavioral interviews.",
    icon: "🚀",
    accent: "from-fuchsia-500 to-pink-700",
    level: "All levels",
    roles: ["Any tech role"],
    modules: [
      {
        title: "Get noticed",
        lessons: [
          {
            slug: "portfolio-projects",
            title: "Build a portfolio that stands out",
            summary: "Projects that prove you can do the job.",
            minutes: 12,
            content: `## Show, don't tell

A great portfolio beats a great resume. Hiring managers want evidence you can build.

### What makes a strong project

- **Solves a real problem** (even a small one for yourself).
- **Is deployed** — a live link beats a screenshot.
- **Has a clear README** — what it does, how to run it, what you learned.
- **Shows range** — at least one project that's *finished and polished* over many that are half-done.

### Project ideas by track

- *Frontend*: a polished app with real data and good UX.
- *Backend/AI*: an API or an AI agent (this repo's notebooks are a perfect base).
- *Data*: an analysis notebook with a clear narrative and visuals.

### Make it findable

- Pin your best repos on GitHub.
- Write a short post explaining one project — it doubles as interview prep.

> One impressive, finished, deployed project is worth more than ten abandoned ones.`,
            quiz: [
              {
                question: "What single thing most strengthens a portfolio project?",
                options: [
                  "Using the most trendy framework",
                  "Being deployed/live with a clear README explaining it",
                  "Having thousands of lines of code",
                  "Keeping it private",
                ],
                answerIndex: 1,
                explanation:
                  "A live, well-documented project lets reviewers actually experience your work and understand your decisions.",
              },
            ],
          },
          {
            slug: "resume-that-passes",
            title: "A resume that passes screening",
            summary: "Beat the filters and impress humans.",
            minutes: 11,
            content: `## Two audiences: a filter and a human

Many resumes are first scanned by software (ATS), then skimmed by a person for ~10 seconds. Optimize for both.

### Structure

- Contact + links (GitHub, portfolio, LinkedIn) at the top.
- A short summary tailored to the role.
- Experience as **impact bullets**, not duties.
- Skills, projects, education.

### Impact bullets: the formula

> **Action verb + what you did + measurable result.**

\`\`\`
❌ "Responsible for the backend."
✅ "Built a REST API serving 2M requests/day, cutting p95 latency 40%."
\`\`\`

### Practical tips

- Mirror keywords from the job description (honestly).
- One page early-career; keep it clean and consistent.
- Quantify everything you can (%, time saved, users, scale).

> Tailor the top third of your resume to each role — that's what gets read.`,
            quiz: [
              {
                question: "Which is the stronger resume bullet?",
                options: [
                  "Worked on the payments team",
                  "Reduced checkout failures 30% by adding idempotent payment retries",
                  "Was responsible for various tasks",
                  "Used many technologies",
                ],
                answerIndex: 1,
                explanation:
                  "Strong bullets pair a concrete action with a measurable result — they show impact, not just responsibility.",
              },
            ],
          },
        ],
      },
      {
        title: "Ace the interview",
        lessons: [
          {
            slug: "interview-prep",
            title: "Technical & behavioral interviews",
            summary: "How to prepare and what interviewers really assess.",
            minutes: 14,
            content: `## What interviews actually test

### Coding / technical rounds

They assess **problem-solving and communication**, not whether you memorized an algorithm. Practice *thinking out loud*:

1. **Clarify** the problem and constraints.
2. **Plan** an approach before coding; state the time/space complexity.
3. **Code** incrementally and talk through it.
4. **Test** with examples and edge cases.

Practice common patterns (arrays/strings, hash maps, two pointers, recursion). Quality reps beat quantity.

### Behavioral rounds — the STAR method

Structure stories as **Situation → Task → Action → Result**:

> "Our deploys kept breaking (S). I owned reliability (T). I added a CI test gate and a staging environment (A). Production incidents dropped 70% over the next quarter (R)."

### System design (mid+ levels)

Practice sketching: requirements → high-level components → data model → bottlenecks → trade-offs.

> Interviewers hire signals: clear thinking, good communication, and how you handle hints. Being coachable beats being a lone genius.`,
            quiz: [
              {
                question: "What does the STAR method help you structure?",
                options: [
                  "A SQL query",
                  "Behavioral interview answers (Situation, Task, Action, Result)",
                  "A system design diagram",
                  "A resume header",
                ],
                answerIndex: 1,
                explanation:
                  "STAR (Situation, Task, Action, Result) gives behavioral answers a clear, results-focused structure.",
              },
              {
                question: "In a coding interview, what should you usually do before writing code?",
                options: [
                  "Start typing immediately to save time",
                  "Clarify the problem and outline an approach out loud",
                  "Ask for the answer",
                  "Pick the most complex algorithm you know",
                ],
                answerIndex: 1,
                explanation:
                  "Clarifying constraints and stating a plan first demonstrates structured problem-solving — exactly what interviewers look for.",
              },
            ],
          },
        ],
      },
    ],
  },
];

// ── Lookup helpers ──────────────────────────────────────────────────────────

export function getTrack(slug: string): Track | undefined {
  return TRACKS.find((t) => t.slug === slug);
}

export function getLesson(trackSlug: string, lessonSlug: string) {
  const track = getTrack(trackSlug);
  if (!track) return undefined;
  for (const mod of track.modules) {
    const lesson = mod.lessons.find((l) => l.slug === lessonSlug);
    if (lesson) return { track, module: mod, lesson };
  }
  return undefined;
}

export function trackLessons(track: Track) {
  return track.modules.flatMap((m) => m.lessons);
}

/** Flat ordered list of {trackSlug, lessonSlug} for prev/next navigation. */
export function lessonOrder(track: Track) {
  return trackLessons(track).map((l) => l.slug);
}

export function totalLessonCount(): number {
  return TRACKS.reduce((sum, t) => sum + trackLessons(t).length, 0);
}
