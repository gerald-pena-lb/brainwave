import Image from "next/image";
import Link from "next/link";
import { BOOKING_URL, CONTACT_EMAIL } from "./config";
import { SiteHeader, SiteFooter } from "./components/SiteChrome";

const STEPS = [
  {
    n: "01",
    name: "Diagnose",
    text: "A short adaptive exam finds exactly where each student is, skill by skill.",
  },
  {
    n: "02",
    name: "Plan",
    text: "A one-page profile and three honest paths to the goal, each with real hours and a timeline.",
  },
  {
    n: "03",
    name: "Teach",
    text: "The teacher leads the class while every student's AI agent adapts practice to their level.",
  },
  {
    n: "04",
    name: "Prove",
    text: "Students are re-measured every season and parents get a clear progress report. Then the loop repeats.",
  },
];

const FEATURES = [
  {
    name: "Room View",
    text: "A live view of every student: on track, struggling or ahead, each with a one-line reason.",
  },
  {
    name: "Next Best Move",
    text: "The AI tells the teacher where to spend the next two minutes, like a mini-lesson for three students with the same mistake.",
  },
  {
    name: "Smart Groups",
    text: "Students are sorted into small groups by skill gap every session, so a class of 20 becomes four classes at the right level.",
  },
  {
    name: "Personal Practice",
    text: "AI voice for speaking practice in English. Step-by-step checks for every math problem.",
  },
  {
    name: "Game Mode",
    text: "Streaks, team challenges and game-style practice that adapts to each level. Students want to come back.",
  },
  {
    name: "Prep on Autopilot",
    text: "Lesson plans, practice sets at three levels, homework grading and parent notes, drafted before class.",
  },
];

const PLATFORMS = [
  {
    name: "AIrene",
    subject: "English",
    text: "Grammar, reading, listening, speaking and writing. Live tutoring with an AI voice.",
    status: "First platform",
    href: "/airene",
  },
  {
    name: "Math",
    subject: "Math academies",
    text: "The same engine, with a math diagnostic and a step-by-step AI tutor.",
    status: "Next",
  },
  {
    name: "Test Prep",
    subject: "IELTS, TOEFL, entrance exams",
    text: "Targeted practice toward a score, with a clear timeline to get there.",
    status: "Later",
  },
];

const OWNER_WINS = [
  ["More students per teacher", "Grow enrollment without hiring at the same rate or losing quality."],
  ["Parents who renew", "A season report shows real progress, so families stay."],
  ["Teachers who stay", "Hours of prep and grading handed to AI. Less burnout."],
  ["An edge on your street", "AI-powered classes that the academy next door can't offer."],
];

const COMPARE = [
  ["LMS", "Stores content and tracks attendance. Does not teach or guide the teacher."],
  ["AI tutoring apps", "One student, one AI, at home. Leaves the teacher and the academy out."],
  ["Borderless", "Diagnoses, plans, teaches live with an agent per student, and proves progress."],
];

// Illustrative Room View tiles for the hero mockup.
const ROOM = [
  ["Ana", "ok"], ["Ben", "ok"], ["Carla", "help"], ["Dev", "ahead"],
  ["Ella", "ok"], ["Finn", "help"], ["Gio", "ok"], ["Hana", "ok"],
  ["Ivan", "ahead"], ["Jay", "ok"], ["Kim", "help"], ["Leo", "ok"],
];

const STATUS_LABEL = { ok: "On track", help: "Needs you", ahead: "Ahead" };

export default function Home() {
  return (
    <>
      <SiteHeader ctaHref={BOOKING_URL} ctaLabel="Book a pilot" />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Agentic AI for academies</p>
              <h1 className="hero-title">
                One teacher.
                <br />
                <span className="hl">Every student</span> seen.
              </h1>
              <p className="hero-sub">
                Borderless Education gives every student in a class of 10 to 20 their own AI agent,
                and gives the teacher one live view of the whole room.
              </p>
              <div className="hero-ctas">
                <a href={BOOKING_URL} className="btn btn-gold">
                  Book a pilot
                </a>
                <a href="#model" className="btn btn-outline">
                  See how it works
                </a>
              </div>
              <p className="hero-for">
                Built for English academies, math academies and supplementary schools.
              </p>
            </div>

            <div className="hero-visual">
              <figure className="hero-photo">
                <Image
                  src="/images/hero-classroom.jpg"
                  alt="A teacher with a tablet leads a class of students working on their own tablets"
                  fill
                  priority
                  sizes="(max-width: 980px) 100vw, 46vw"
                />
              </figure>
              <div className="room" aria-label="Example of the Room View dashboard">
                <div className="room-head">
                  <span className="room-title">Room View</span>
                  <span className="room-live">
                    <span className="dot" /> Live
                  </span>
                </div>
                <div className="room-grid">
                  {ROOM.map(([name, s]) => (
                    <div key={name} className={`tile tile-${s}`}>
                      <span className="tile-name">{name}</span>
                      <span className="tile-status">{STATUS_LABEL[s]}</span>
                    </div>
                  ))}
                </div>
                <div className="room-move">
                  <span className="room-move-label">Next best move</span>
                  <p>Carla, Finn and Kim are mixing up past tense on irregular verbs. Pull them together for a 3-minute mini-lesson.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="section">
          <div className="wrap">
            <p className="eyebrow">The problem</p>
            <h2 className="h2">
              A class of 15.
              <br />
              Attention for 3.
            </h2>
            <div className="problem-grid">
              <div className="problem">
                <h3>Students get lost quietly</h3>
                <p>The teacher finds out who is behind at the quiz, when it's already too late.</p>
              </div>
              <div className="problem">
                <h3>One pace for everyone</h3>
                <p>Strong students get bored. Struggling students fall further behind.</p>
              </div>
              <div className="problem">
                <h3>Teachers drown in admin</h3>
                <p>Prep, grading, practice sheets and parent updates eat hours every week.</p>
              </div>
              <div className="problem">
                <h3>Progress is hard to prove</h3>
                <p>Parents see a grade, not what improved. Renewals are always at risk.</p>
              </div>
            </div>
          </div>
        </section>

        {/* MODEL */}
        <section id="model" className="section section-stone">
          <div className="wrap">
            <p className="eyebrow eyebrow-deep">How it works</p>
            <h2 className="h2">Diagnose. Plan. Teach. Prove.</h2>
            <p className="lead">Four steps, from first test to real progress. Then the loop starts again.</p>
            <ol className="steps">
              {STEPS.map((s) => (
                <li key={s.n} className="step">
                  <span className="step-n">{s.n}</span>
                  <h3 className="step-name">{s.name}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CLASSROOM */}
        <section id="classroom" className="section">
          <div className="wrap">
            <p className="eyebrow">In the classroom</p>
            <h2 className="h2">
              The AI does the reps.
              <br />
              <span className="hl">The teacher</span> does the teaching.
            </h2>
            <figure className="wide-photo">
              <Image
                src="/images/teacher-dashboard.jpg"
                alt="A teacher checks a class dashboard on a tablet while students practice on their own tablets"
                fill
                sizes="(max-width: 1200px) 100vw, 1144px"
              />
            </figure>
            <div className="feature-grid">
              {FEATURES.map((f) => (
                <div key={f.name} className="feature">
                  <h3>{f.name}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLATFORMS */}
        <section id="platforms" className="section section-dark2">
          <div className="wrap">
            <p className="eyebrow">Platforms</p>
            <h2 className="h2">One engine. Every subject.</h2>
            <p className="lead">
              Each Borderless platform runs the same Diagnose, Plan, Teach, Prove loop, with its own diagnostic, skill map and AI tutor.
            </p>
            <div className="platform-grid">
              {PLATFORMS.map((p, i) => (
                <div key={p.name} className={`platform ${i === 0 ? "platform-main" : ""}`}>
                  <span className="platform-status">{p.status}</span>
                  <h3 className="platform-name">{p.name}</h3>
                  <p className="platform-subject">{p.subject}</p>
                  <p>{p.text}</p>
                  {p.href && (
                    <Link href={p.href} className="platform-link">
                      Explore {p.name} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OWNERS */}
        <section id="owners" className="section">
          <div className="wrap">
            <p className="eyebrow">For academy owners</p>
            <h2 className="h2">
              Built to grow <span className="hl">your academy</span>.
            </h2>
            <div className="owners-layout">
              <figure className="side-photo">
                <Image
                  src="/images/small-group.jpg"
                  alt="A teacher kneels beside three students and points at a tablet they are sharing"
                  fill
                  sizes="(max-width: 980px) 100vw, 40vw"
                />
              </figure>
              <div className="owner-grid">
                {OWNER_WINS.map(([t, d]) => (
                  <div key={t} className="owner">
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="compare">
              <h3 className="compare-title">More than an LMS</h3>
              {COMPARE.map(([name, text]) => (
                <div key={name} className={`compare-row ${name === "Borderless" ? "compare-us" : ""}`}>
                  <span className="compare-name">{name}</span>
                  <span className="compare-text">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="cta">
          <div className="wrap cta-inner">
            <h2 className="cta-title">Bring Borderless to your academy.</h2>
            <p className="cta-sub">
              Start with a one-season pilot. We diagnose your students, run the classroom layer with your teachers, and show you the results.
            </p>
            <a href={BOOKING_URL} className="btn btn-dark">
              Book a pilot
            </a>
            {CONTACT_EMAIL && (
              <p className="cta-mail">
                Or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
