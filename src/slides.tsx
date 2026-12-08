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
        <h1 className="poster">
          <span>Ananyaa</span>
          <span className="accent">Wrapped</span>
        </h1>
        <div className="gem" aria-hidden="true">
          <span className="gem-core" />
        </div>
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
    id: "raizen",
    theme: "purple",
    kicker: "May 2026 – Aug 2026",
    label: "Software Engineer Intern at RaizenAI",
    render: () => (
      <>
        <h2 className="name">RaizenAI</h2>
        <p className="role">Software Engineer Intern · EduVerse</p>
        <p className="meta">Fairfax, VA · Remote</p>
        <ul className="points">
          <li>
            Candidate, job, and score schemas in Django, plus a provider-agnostic adapter, with
            unit tests.
          </li>
          <li>CSV export, an authenticated shortlist API, and HMAC-signed webhooks.</li>
          <li>
            Replaced mock data with verified product data on recruiter dashboards. Fixed an
            analytics metric to use real invite-link data, with tests for integrity and funnel
            accuracy.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "robotics",
    theme: "orange",
    kicker: "Robotics",
    label: "Robotix Institute, 30+ students",
    render: () => (
      <>
        <h2 className="hero">30+</h2>
        <p className="role">students, ages 5–14</p>
        <p className="meta">Robotix Institute · Nashville, TN · May 2023 – Aug 2024</p>
        <div className="statpair">
          <p>
            <strong>+25%</strong>
            engagement
          </p>
          <p>
            <strong>+20%</strong>
            program effectiveness
          </p>
        </div>
        <p className="meta">Mentored in robotics and coding. Curriculum and structured feedback.</p>
      </>
    ),
  },
  {
    id: "tutor",
    theme: "blue",
    kicker: "Tutoring",
    label: "AGrade Ahead, 15% average grade improvement",
    render: () => (
      <>
        <h2 className="hero">+15%</h2>
        <p className="role">average grade improvement</p>
        <p className="meta">Math and English · K–12</p>
        <p className="meta">AGrade Ahead · Smyrna, GA · Jul 2021 – May 2023</p>
      </>
    ),
  },
  {
    id: "greengain",
    theme: "ink",
    kicker: "Track 01",
    label: "GreenGain",
    render: () => (
      <>
        <h2 className="name accent">GreenGain</h2>
        <p className="role">High-protein vegetarian recipes</p>
        <p className="meta">
          Filters by meal type, cook time, and serving size. Prisma and PostgreSQL for recipes,
          favorites, and ingredient scaling. Spoonacular API. Deployed on Vercel with a Supabase
          database.
        </p>
        <p className="stack">Next.js · TypeScript · React · Prisma · PostgreSQL</p>
        <GitHubLink href="https://github.com/ananyaananavala/GreenGain" />
      </>
    ),
  },
  {
    id: "events",
    theme: "green",
    kicker: "Track 02",
    label: "Event Analytics, 300K+ records",
    render: () => (
      <>
        <h2 className="hero">300K+</h2>
        <p className="role">event records</p>
        <p className="meta">
          15 analytical SQL queries: DAU, WAU, MAU, cohort retention, and funnel drop-off.
          Composite and GIN indexes, materialized views, and EXPLAIN ANALYZE. Streamlit and Plotly
          dashboard.
        </p>
        <p className="stack">PostgreSQL · Docker · Python · Streamlit · Plotly</p>
        <GitHubLink href="https://github.com/ananyaananavala/event-analytics-platform" />
      </>
    ),
  },
  {
    id: "kafka",
    theme: "magenta",
    kicker: "Track 03",
    label: "FastAPI and Kafka",
    render: () => (
      <>
        <h2 className="name">
          FastAPI
          <br />+ Kafka
        </h2>
        <p className="role">Producer and consumer</p>
        <p className="meta">
          The producer auto-creates topics. The consumer polls in the background with asyncio so
          FastAPI stays unblocked. Docker version and serialization debugging.
        </p>
        <p className="stack">Python · FastAPI · Apache Kafka · Docker</p>
        <GitHubLink href="https://github.com/ananyaananavala/fastapi-kafka-producer-consumer" />
      </>
    ),
  },
  {
    id: "medminder",
    theme: "purple",
    kicker: "Track 04",
    label: "MedMinder, 2nd place at JVAC",
    render: () => (
      <>
        <h2 className="hero">2nd</h2>
        <p className="role">place at JVAC</p>
        <p className="meta">
          MedMinder, a Java medication tracker for seniors. Confirmation reminders, then a repeat
          alert every 30 minutes if a dose is missed.
        </p>
        <p className="stack">Java · Junior Vanderbilt App Competition</p>
      </>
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
