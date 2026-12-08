import type { ReactNode } from "react";
import type { ThemeName } from "./theme";

export type Actions = {
  onPlay: () => void;
  onReplay: () => void;
};

export type Slide = {
  id: string;
  theme: ThemeName;
  kicker: string;
  label: string;
  render: (actions: Actions) => ReactNode;
};

function GitHubLink({ href }: { href: string }) {
  return (
    <a className="link-btn" href={href} target="_blank" rel="noreferrer">
      Open on GitHub
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export const slides: Slide[] = [
  {
    id: "open",
    theme: "ink",
    kicker: "Press play",
    label: "Ananyaa Wrapped",
    render: ({ onPlay }) => (
      <>
        <h1 className="intro-title">
          <span>Buckle up,</span>
          <span>Ananyaa Nanavala</span>
        </h1>
        <p className="lede">Computer science at George Mason University.</p>
        <button type="button" className="play-xl" onClick={onPlay}>
          <span className="play-xl-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path d="M8 5.2v13.6L19.2 12 8 5.2z" fill="currentColor" />
            </svg>
          </span>
          Play
        </button>
        <p className="hint">Arrow keys, swipe, or the screen edges.</p>
      </>
    ),
  },
  {
    id: "gmu",
    theme: "green",
    kicker: "Campus",
    label: "George Mason University, GPA 3.75, May 2028",
    render: () => (
      <>
        <h2 className="hero">3.75</h2>
        <p className="role">GPA</p>
        <p className="display-sm">May 2028</p>
        <p className="meta">Expected graduation · B.S. Computer Science</p>
        <p className="meta">George Mason University · Fairfax, VA</p>
      </>
    ),
  },
  {
    id: "genres",
    theme: "magenta",
    kicker: "Top genres",
    label: "Languages and tools",
    render: () => (
      <>
        <ul className="genres">
          <li>Python</li>
          <li>Java</li>
          <li>TypeScript</li>
          <li>SQL</li>
        </ul>
        <p className="tools">
          Django · FastAPI · Next.js · React · Prisma · Streamlit · Docker · Kafka · Git
        </p>
      </>
    ),
  },
  {
    id: "experience",
    theme: "purple",
    kicker: "Experience",
    label: "RaizenAI, Robotix Institute, and AGrade Ahead",
    render: () => (
      <div className="set">
        <article>
          <h2>RaizenAI</h2>
          <p className="stack">Software Engineer Intern · EduVerse</p>
          <p className="meta">May 2026 – Aug 2026 · Fairfax, VA · Remote</p>
          <p className="meta">
            Django schemas for candidates, jobs, and scores, plus a provider-agnostic adapter, with
            unit tests. CSV export, an authenticated shortlist API, and HMAC-signed webhooks.
            Verified product data on recruiter dashboards, and an analytics metric fixed to real
            invite-link data, with tests for integrity and funnel accuracy.
          </p>
        </article>
        <article>
          <h2>Robotix Institute</h2>
          <p className="statline">30+ · +25% · +20%</p>
          <p className="meta">May 2023 – Aug 2024 · Nashville, TN</p>
          <p className="meta">
            Mentored 30+ students, ages 5–14, in robotics and coding. Curriculum and structured
            feedback. Engagement +25%. Program effectiveness +20%.
          </p>
        </article>
        <article>
          <h2>AGrade Ahead</h2>
          <p className="statline">+15%</p>
          <p className="meta">Jul 2021 – May 2023 · Smyrna, GA</p>
          <p className="meta">
            Math and English online tutor for K–12. 15% average grade improvement.
          </p>
        </article>
      </div>
    ),
  },
  {
    id: "projects",
    theme: "ink",
    kicker: "Top tracks",
    label: "GreenGain, Event Analytics, FastAPI and Kafka, MedMinder",
    render: () => (
      <div className="set">
        <article>
          <h2>GreenGain</h2>
          <p className="stack">Next.js · TypeScript · React · Prisma · PostgreSQL</p>
          <p className="meta">
            High-protein vegetarian recipes, filtered by meal type, cook time, and serving size.
            Prisma and PostgreSQL for recipes, favorites, and ingredient scaling. Spoonacular API.
            Deployed on Vercel with a Supabase database.
          </p>
          <GitHubLink href="https://github.com/ananyaananavala/GreenGain" />
        </article>
        <article>
          <h2>Event Analytics</h2>
          <p className="statline">300K+</p>
          <p className="stack">PostgreSQL · Docker · Python · Streamlit · Plotly</p>
          <p className="meta">
            300K+ records. 15 analytical SQL queries: DAU, WAU, MAU, cohort retention, and funnel
            drop-off. Composite and GIN indexes, materialized views, and EXPLAIN ANALYZE.
          </p>
          <GitHubLink href="https://github.com/ananyaananavala/event-analytics-platform" />
        </article>
        <article>
          <h2>FastAPI + Kafka</h2>
          <p className="stack">Python · FastAPI · Apache Kafka · Docker</p>
          <p className="meta">
            The producer auto-creates topics. The consumer polls in the background with asyncio so
            FastAPI stays unblocked. Docker version and serialization debugging.
          </p>
          <GitHubLink href="https://github.com/ananyaananavala/fastapi-kafka-producer-consumer" />
        </article>
        <article>
          <h2>MedMinder</h2>
          <p className="statline">2nd</p>
          <p className="stack">Java · Junior Vanderbilt App Competition</p>
          <p className="meta">
            A medication tracker for seniors. Confirmation reminders, then a repeat alert every 30
            minutes if a dose is missed. 2nd place at JVAC.
          </p>
        </article>
      </div>
    ),
  },
  {
    id: "leadership",
    theme: "orange",
    kicker: "Aug 2025 – present",
    label: "Networking Chair and Treasurer",
    render: () => (
      <>
        <p className="role">George Mason University · Fairfax, VA</p>
        <div className="duo">
          <article>
            <h2>Networking Chair</h2>
            <p className="stack">Computer Science Club</p>
            <p className="meta">
              Records for cross-club partnerships, and networking across computer science and other
              fields.
            </p>
          </article>
          <article>
            <h2>Treasurer</h2>
            <p className="stack">Indian Student Association</p>
            <p className="meta">
              Budget, income and expenses, reimbursements, and purchases for cultural and social
              events.
            </p>
          </article>
        </div>
      </>
    ),
  },
  {
    id: "skills",
    theme: "blue",
    kicker: "Toolkit",
    label: "Languages, tools, and databases",
    render: () => (
      <div className="groups">
        <section>
          <h2>Languages</h2>
          <p>Python · Java · TypeScript · SQL</p>
        </section>
        <section>
          <h2>Frameworks and tools</h2>
          <p>Django · FastAPI · Next.js · React · Prisma · Streamlit · Docker · Kafka · Git</p>
        </section>
        <section>
          <h2>Databases</h2>
          <p>PostgreSQL · Supabase</p>
        </section>
      </div>
    ),
  },
  {
    id: "outro",
    theme: "ink",
    kicker: "Outro",
    label: "Email, phone, and GitHub",
    render: ({ onReplay }) => (
      <>
        <h2 className="name">
          Ananyaa
          <br />
          Nanavala
        </h2>
        <div className="contacts">
          <a href="mailto:ananyaa.0116@gmail.com">
            <span>Email</span>
            <strong>ananyaa.0116@gmail.com</strong>
          </a>
          <a href="tel:+16292451773">
            <span>Phone</span>
            <strong>629-245-1773</strong>
          </a>
          <a href="https://github.com/ananyaananavala" target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <strong>github.com/ananyaananavala</strong>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <button type="button" className="link-btn" onClick={onReplay}>
          Play it again
        </button>
      </>
    ),
  },
];
