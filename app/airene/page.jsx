import Image from "next/image";
import "./airene.css";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import Reveal from "../components/Reveal";
import SlideNav from "./SlideNav";
import DiscoveryQuestions from "./DiscoveryQuestions";
import BookingForm from "./BookingForm";

/*
 * AIrene page. One full screen per section, so it reads as a website and can
 * also be presented section by section (dots on the right, arrow keys, "Next").
 * Colors: AIrene's own palette (ink, paper, gold, red). Type and layout: the
 * Borderless Education website (Montserrat, bold headings, pill buttons).
 * Hard rules: no prices or tiers, no em dashes, no invented proof.
 */

export const metadata = {
  title: "AIrene: AI English teacher for academies | Borderless Education",
  description:
    "AIrene measures first, then teaches. One teacher, a class of 10 to 20, and a personal English plan for every student. Built for English academies in Southeast Asia.",
};

const SLIDES = [
  { id: "top", label: "AIrene" },
  { id: "problem", label: "The problem" },
  { id: "meet", label: "Meet AIrene" },
  { id: "how-it-works", label: "How it works" },
  { id: "academies", label: "For academies" },
  { id: "families", label: "For families" },
  { id: "trust", label: "Why trust it" },
  { id: "questions", label: "Is it right for you" },
  { id: "book", label: "Book" },
  { id: "faq", label: "FAQ" },
];

// Illustrative values only. Each visual is labelled as an example on the page.
const HERO_PROFILE = [
  { skill: "Reading", value: 78, level: "B2" },
  { skill: "Grammar", value: 62, level: "B1" },
  { skill: "Writing", value: 48, level: "A2" },
  { skill: "Listening", value: 66, level: "B1" },
  { skill: "Speaking", value: 30, level: "A2", weak: true },
];
const LEARNERS = [
  {
    name: "Learner A",
    rows: [
      { skill: "Reading", value: 82 },
      { skill: "Grammar", value: 66 },
      { skill: "Writing", value: 58 },
      { skill: "Listening", value: 60 },
      { skill: "Speaking", value: 22, weak: true },
    ],
  },
  {
    name: "Learner B",
    rows: [
      { skill: "Reading", value: 26, weak: true },
      { skill: "Grammar", value: 52 },
      { skill: "Writing", value: 34, weak: true },
      { skill: "Listening", value: 74 },
      { skill: "Speaking", value: 80 },
    ],
  },
];

const PAINS = [
  ["One grade hides everything.", "A single score can't show which skill needs work."],
  ["Teachers run out of time.", "With a full class, there's no time for targeted speaking practice or one-to-one feedback."],
  ["Parents fly blind.", "They pay for extra lessons and hope, with no honest measure of progress."],
];

const STEPS = [
  {
    name: "Diagnose",
    text: "A short adaptive exam covering grammar, reading, listening (audio only), speaking (recorded) and writing. About twenty minutes.",
  },
  {
    name: "Plan",
    text: "A one-page profile shows the shape of each learner's English in plain words, then three honest paths to the goal, each with the real hours and timeline it takes.",
  },
  {
    name: "Teach",
    text: "Live one-to-one voice practice with Irene, our AI tutor, as often as the learner wants, alongside your classes.",
  },
  {
    name: "Prove",
    text: "Learners are re-measured every season, so the plan follows real progress and parents see it.",
  },
];

const ACADEMY = [
  ["One teacher, every student covered", "Run a class of 10 to 20 while each student follows their own plan."],
  ["Admin console", "See every learner's profile, progress and practice in one place."],
  ["Separate access", "Admin, guardian and student logins, each seeing what they need."],
  ["Reports parents trust", "A clear, shareable report that shows parents exactly what they're paying for and what progress looks like."],
];

const FAMILIES = [
  ["A clear verdict", "Their child's English, skill by skill, and the one thing to work on in each."],
  ["A real speaking check", "Scored on the same descriptors IELTS examiners use, with the specific sounds and structures to fix."],
  ["Three plans to choose from", "Real hours and a realistic timeline. No false promises."],
  ["A report to keep", "A shareable PDF they can save and forward."],
];

const TRUST = [
  ["It measures, it doesn't guess.", "Strict scoring on examiner standards. No inflated results."],
  ["It's honest.", "Gaps are framed as practice time, never the child's ability. No pressure."],
  ["It shows its work.", "Every plan lays out the hours, the trade-offs and the destination."],
  ["It's one system.", "Diagnostic, report, tutoring and admin oversight in one place, built for Southeast Asia."],
];

const FAQ = [
  ["Does AIrene replace teachers?", "No. It helps a teacher handle a full class while every student gets a personal plan and extra practice."],
  ["What ages does it support?", "Grade 1 to 12 learners."],
  ["Which skills does it measure?", "Grammar, reading, listening, speaking and writing, broken down into eight real skills."],
  ["How is speaking scored?", "Against the same descriptors IELTS examiners use, and the scoring is deliberately strict."],
  ["How often are learners re-measured?", "Every season, so the plan follows real progress."],
  ["Can we start with a short call?", "Yes. Choose an online consultation in the booking form. It's a quick video call to talk through your academy."],
  ["How much does it cost?", "It depends on how many learners you have and which setup fits your academy. We'll give you a real answer in your session, not a guess."],
];

/* ---------- small building blocks ---------- */

function Slide({ id, tone, next, nextLabel = "Next", children }) {
  return (
    <section id={id} className={`ar-slide ar-${tone}`}>
      <div className="wrap ar-slide-inner">{children}</div>
      {next && (
        <a href={`#${next}`} className="ar-next">
          {nextLabel} <span aria-hidden="true">↓</span>
        </a>
      )}
    </section>
  );
}

function Eyebrow({ children }) {
  return <p className="ar-eyebrow">{children}</p>;
}

// The company model as a recurring motif; the current step is highlighted.
function ModelStrip({ current }) {
  return (
    <p className="ar-model" aria-label="Diagnose, Plan, Teach, Prove">
      {STEPS.map((s) => (
        <span key={s.name} className={s.name === current ? "ar-model-on" : undefined}>
          {s.name}.
        </span>
      ))}
    </p>
  );
}

function SkillBars({ rows, showLevel = false }) {
  return (
    <ul className="ar-bars">
      {rows.map((r) => (
        <li key={r.skill} className={r.weak ? "ar-bar ar-bar-weak" : "ar-bar"}>
          <span className="ar-bar-label">{r.skill}</span>
          <span aria-hidden="true" className="ar-bar-track">
            <span className="ar-bar-fill" style={{ width: `${r.value}%` }} />
          </span>
          <span className="ar-bar-tag">
            {showLevel && r.level}
            {r.weak && <strong className="ar-weak">Weak</strong>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- page ---------- */

export default function AirenePage() {
  return (
    <>
      <SiteHeader ctaHref="#book" ctaLabel="Book a session" />
      <SlideNav slides={SLIDES} />

      <main className="ar">
        {/* 1. HERO */}
        <Slide id="top" tone="dark" next="problem">
          <div className="ar-hero-grid">
            <Reveal>
              <Eyebrow>AIrene by Borderless Education</Eyebrow>
              <h1 className="ar-h1">
                Know the gap.
                <br />
                <span className="ar-hl">Close the gap.</span>
              </h1>
              <p className="ar-lead">
                An AI English teacher that measures first, then teaches. One teacher, a class of 10 to 20, and a
                personal plan for every student.
              </p>
              <div className="ar-ctas">
                <a href="#book" className="ar-btn ar-btn-gold">
                  Book a session
                </a>
                <a href="#how-it-works" className="ar-btn ar-btn-outline">
                  See how it works
                </a>
              </div>
            </Reveal>

            <Reveal className="ar-profile" aria-label="Example learner profile">
              <div className="ar-profile-head">
                <div>
                  <p className="ar-kicker">Learner profile</p>
                  <p className="ar-profile-name">Example learner, Grade 8</p>
                </div>
                <span className="ar-example">Example</span>
              </div>
              <SkillBars rows={HERO_PROFILE} showLevel />
              <div className="ar-focus">
                <p className="ar-focus-label">Work on first</p>
                <p>Speaking: full sentences without long pauses.</p>
              </div>
            </Reveal>
          </div>
        </Slide>

        {/* 2. PROBLEM */}
        <Slide id="problem" tone="light" next="meet">
          <Reveal className="ar-narrow">
            <Eyebrow>The problem</Eyebrow>
            <h2 className="ar-h2">One English grade hides the real story.</h2>
            <p className="ar-body">
              Most learners get one English level. But a &quot;B1&quot; student can read well and still struggle to say a
              full sentence. One score never tells a teacher or a parent what is actually wrong.
            </p>
          </Reveal>

          <Reveal className="ar-twins">
            {LEARNERS.map((l) => (
              <div key={l.name} className="ar-card">
                <p className="ar-twin-head">
                  {l.name} <span className="ar-grade">B1</span>
                </p>
                <SkillBars rows={l.rows} />
              </div>
            ))}
            <p className="ar-note">Same grade. Different gaps. Examples only.</p>
          </Reveal>

          <Reveal className="ar-pains">
            {PAINS.map(([t, d]) => (
              <div key={t} className="ar-pain">
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </Reveal>
        </Slide>

        {/* 3. SOLUTION */}
        <Slide id="meet" tone="gold" next="how-it-works">
          <div className="ar-split">
          <Reveal>
            <Eyebrow>The solution</Eyebrow>
            <h2 className="ar-h2 ar-h2-xl">Meet AIrene.</h2>
            <p className="ar-big">
              AIrene is an agentic AI English teacher. It finds each learner&apos;s real English, skill by skill, and
              builds the exact plan to move them up.
            </p>
            <p className="ar-big">
              Your teachers stay in charge. AIrene does the measuring, planning and extra practice that no teacher has
              the hours for.
            </p>
            <ModelStrip />
          </Reveal>
          <Reveal as="figure" className="ar-photo ar-photo-tall">
            <Image
              src="/images/speaking-practice.jpg"
              alt="A student wearing headphones speaks toward a tablet during practice"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </Reveal>
          </div>
        </Slide>

        {/* 4. HOW IT WORKS */}
        <Slide id="how-it-works" tone="dark" next="academies">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="ar-h2">Diagnose. Plan. Teach. Prove.</h2>
          </Reveal>
          {/* Vertical timeline on mobile, numbered row on desktop */}
          <Reveal as="ol" className="ar-steps">
            {STEPS.map((s, i) => (
              <li key={s.name} className="ar-step">
                <span aria-hidden="true" className="ar-step-n">
                  {i + 1}
                </span>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Reveal>
        </Slide>

        {/* 5. FOR ACADEMIES */}
        <Slide id="academies" tone="light" next="families">
          <Reveal>
            <Eyebrow>For academies</Eyebrow>
            <h2 className="ar-h2">Built for teachers running real classes.</h2>
          </Reveal>
          <div className="ar-split ar-split-photo-first">
          <Reveal as="figure" className="ar-photo">
            <Image
              src="/images/small-group.jpg"
              alt="A teacher kneels beside three students and points at a tablet they are sharing"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </Reveal>
          <Reveal className="ar-stack">
            {ACADEMY.map(([t, d]) => (
              <div key={t} className="ar-card ar-card-bar">
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </Reveal>
          </div>
          <ModelStrip current="Teach" />
        </Slide>

        {/* 6. WHAT FAMILIES RECEIVE */}
        <Slide id="families" tone="dark" next="trust">
          <Reveal>
            <Eyebrow>What families receive</Eyebrow>
            <h2 className="ar-h2">Clarity parents can hold in their hands.</h2>
          </Reveal>
          <div className="ar-split ar-split-photo-first">
          <Reveal as="figure" className="ar-photo">
            <Image
              src="/images/parent-report.jpg"
              alt="A parent and child smile while reading a progress report on a tablet at home"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </Reveal>
          <Reveal className="ar-grid-2x2">
            {FAMILIES.map(([t, d], i) => (
              <div key={t} className="ar-card-ghost">
                <span aria-hidden="true" className="ar-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </Reveal>
          </div>
          <ModelStrip current="Prove" />
        </Slide>

        {/* 7. WHY ACADEMIES TRUST IT */}
        <Slide id="trust" tone="light" next="questions">
          <div className="ar-narrow-wide">
            <Reveal>
              <Eyebrow>Why academies trust it</Eyebrow>
              <h2 className="ar-h2">Built to tell the truth.</h2>
            </Reveal>
            <Reveal as="dl" className="ar-rows">
              {TRUST.map(([t, d]) => (
                <div key={t} className="ar-row">
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </Reveal>
            {/*
              PROOF PLACEHOLDER: add real academy results, quotes and logos here once
              you have written permission to use them. Never ship invented proof.
              <ProofStrip items={[{ quote: "", name: "", academy: "" }]} />
            */}
          </div>
        </Slide>

        {/* 8. DISCOVERY QUESTIONS */}
        <Slide id="questions" tone="dark" next="book">
          <div className="ar-narrow">
            <Reveal>
              <Eyebrow>Before anything else</Eyebrow>
              <h2 className="ar-h2">Is AIrene right for your academy?</h2>
              <p className="ar-lead">
                Before we show you anything, we want to understand your learners. Here are the questions we&apos;ll
                explore together.
              </p>
            </Reveal>
            <Reveal className="ar-q-wrap">
              <DiscoveryQuestions />
              <div className="ar-q-cta">
                <p>If these questions hit home, let&apos;s talk.</p>
                <a href="#book" className="ar-btn ar-btn-gold">
                  Book a session
                </a>
              </div>
            </Reveal>
          </div>
        </Slide>

        {/* 9. BOOK */}
        <Slide id="book" tone="gold" next="faq" nextLabel="Questions">
          <div className="ar-book-grid">
            <Reveal>
              <Eyebrow>Book a session</Eyebrow>
              <h2 className="ar-h2">Let&apos;s talk about your learners.</h2>
              <p className="ar-body">
                Book a 45-minute session. We&apos;ll run a live diagnostic with one or two of your students (or a demo
                learner), walk you through a real profile, and map what a pilot group could look like for your academy.
              </p>
              <p className="ar-body">
                Not ready for that yet? Choose a quick online consultation instead. It&apos;s a short video call to talk
                through your academy and your learners.
              </p>
              <ModelStrip current="Diagnose" />
            </Reveal>
            <Reveal>
              <BookingForm />
            </Reveal>
          </div>
        </Slide>

        {/* 10. FAQ */}
        <Slide id="faq" tone="light">
          <div className="ar-narrow">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="ar-h2">Questions academies ask.</h2>
            </Reveal>
            <Reveal className="ar-faq">
              {FAQ.map(([q, a]) => (
                <details key={q} className="ar-faq-item">
                  <summary>
                    {q}
                    <span aria-hidden="true" className="ar-faq-plus">
                      +
                    </span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </Reveal>
            <a href="#book" className="ar-btn ar-btn-ink ar-faq-cta">
              Book a session
            </a>
          </div>
        </Slide>
      </main>

      <SiteFooter />
    </>
  );
}
