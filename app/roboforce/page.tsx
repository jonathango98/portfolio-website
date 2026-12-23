import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hairline from "@/components/Hairline";
import Link from "next/link";
import Untangle from "./Untangle";
import * as visuals from "./visuals";
import styles from "./page.module.css";
import { SITE_URL } from "@/app/site";

const description =
  "Leading the team and building the software behind robot-learning data collection at RoboForce Inc.: 1,000+ demonstration episodes a day across 10+ stations and 20+ operators.";

export const metadata: Metadata = {
  title: "I Teach People to Teach Robots",
  description,
  alternates: {
    canonical: "/roboforce",
  },
  openGraph: {
    title: "I Teach People to Teach Robots — Jonathan Goenadibrata",
    description,
    url: "/roboforce",
    // TODO: swap for a station photo / operator-UI screenshot when available.
    images: [
      {
        url: "/images/headshot.jpg",
        width: 800,
        height: 1000,
        alt: "Portrait of Jonathan Goenadibrata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "I Teach People to Teach Robots — Jonathan Goenadibrata",
    description,
    images: ["/images/headshot.jpg"],
  },
};

const pageUrl = `${SITE_URL}/roboforce`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "I Teach People to Teach Robots",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "CreativeWork",
      name: "I Teach People to Teach Robots — Robot Learning Data at RoboForce Inc.",
      datePublished: "2026-04-01",
      keywords:
        "teleoperation, robot learning, demonstration data collection, Vision-Language-Action models, VLA training data, GELLO, UMI, Universal Robots UR5e, RoboForce Titan, data operations, team leadership, ROS 2, Python",
      about: [
        { "@type": "Thing", name: "Robot learning data collection" },
        { "@type": "Thing", name: "Vision-Language-Action models" },
      ],
      description,
      url: pageUrl,
      author: { "@id": `${SITE_URL}/#person` },
      creator: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      inLanguage: "en-US",
    },
  ],
};

const heroStats = [
  { value: "1,000+", label: "episodes per day", primary: true },
  { value: "10+", label: "stations, 2 shifts" },
  { value: "20+", label: "operators led" },
  { value: "3x", label: "station efficiency" },
];

const heroMeta = [
  {
    label: "Role",
    value: "Data Operations Shift Lead",
    detail: "RoboForce Inc.\nMilpitas, CA · Apr 2026 – Present",
  },
  { label: "Platforms", value: "RoboForce Titan · Universal Robots UR5e" },
  { label: "Controllers", value: "GELLO · UMI · Vive Trackers · VR" },
  { label: "Output", value: "Demonstration data for VLA training" },
];

const team = [
  { title: "SOPs", desc: "Written from doing the task." },
  { title: "Training", desc: "Up to speed in 1 week, running solo in 2." },
  { title: "Operations", desc: "Schedules, reviews, and reports, automated." },
];

const process = [
  {
    title: "Scope",
    visual: visuals.propose,
    details: [
      { title: "Ask", desc: "What the engineers need." },
      { title: "Propose", desc: "Useful to them, easy to collect." },
    ],
  },
  {
    title: "Build",
    visual: visuals.build,
    details: [
      { title: "UI", desc: "Improved live with collectors." },
      { title: "Stock", desc: "Buy it, find it, or CAD it." },
    ],
  },
  {
    title: "Run",
    visual: visuals.track,
    details: [
      { title: "Delegate", desc: "Everyone knows what to collect." },
      { title: "Track", desc: "What's done, what's left." },
    ],
  },
  {
    title: "Report",
    visual: visuals.report,
    details: [
      { title: "Update", desc: "Progress back to engineers." },
      { title: "Repeat", desc: "Edge cases, special projects, final tuning." },
    ],
  },
];

const systems = [
  {
    title: "Daily Summary",
    desc: "Typed by hand at closing, so a missed day was gone. Now it records itself.",
    tech: "Python · crontab · curses · QR",
    visual: visuals.daily,
  },
  {
    title: "Check-In",
    desc: "Settings spread by word of mouth, and mismatched data got thrown out. Now every station is checked first.",
    visual: visuals.checkIn,
  },
  {
    title: "Interviews",
    desc: "Questions were random, and important ones got missed. Now everyone gets the same questions, one rubric, and a clear cutoff score.",
    visual: visuals.interviews,
  },
];

const scores = [
  { name: "Me", score: 2.74 },
  { name: "Team", score: 2.41 },
];

const bridge = [
  {
    title: "For Engineers",
    desc: "I turn their big ideas into a concrete, actionable plan.",
    visual: visuals.doable,
  },
  {
    title: "For Operators",
    desc: "Programs, SOPs, and bash aliases turn terminal work into a push of a button.",
    visual: visuals.simplify,
  },
];

const RESUME = "/resumes/Tech Resume - Jonathan Goenadibrata.pdf";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jonathangoenadibrata/" },
  { label: "GitHub", href: "https://github.com/jonathango98" },
];

export default function RoboforcePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main id="main" className={styles.page}>
        <Link href="/" className={styles.back}>
          <span aria-hidden="true">←</span> Back
        </Link>

        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <header className={styles.hero}>
          <div className={styles.heroMain}>
            <div>
              <h1 className={styles.heroTitle}>
                I Teach People<br />to Teach Robots
              </h1>
              <p className={styles.heroSub}>
                I built the team, and I build the tools it runs on.
              </p>
            </div>
            <div className={styles.heroFigure}>
              <Hairline name="gello" label="Two GELLO leader arms driving two UR arms mounted in a V" />
            </div>
          </div>

          <div className={styles.heroStats}>
            {heroStats.map((s) => (
              <div
                key={s.label}
                className={
                  s.primary
                    ? `${styles.heroStat} ${styles.heroStatPrimary}`
                    : styles.heroStat
                }
              >
                <span className={styles.heroStatValue}>{s.value}</span>
                <span className={styles.heroStatLabel}>{s.label}</span>
              </div>
            ))}
          </div>

          <dl className={styles.heroMeta}>
            {heroMeta.map((m) => (
              <div key={m.label} className={styles.heroMetaItem}>
                <dt className={`label ${styles.heroMetaLabel}`}>{m.label}</dt>
                <dd className={styles.heroMetaValue}>
                  {m.value}
                  {m.detail && (
                    <span className={styles.heroMetaDetail}>{m.detail}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        {/* ── Origin ───────────────────────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="origin-h">
          <h2 id="origin-h" className={styles.originLead}>
            I was RoboForce&apos;s first data collector.
            <br />
            Then I built the team.
          </h2>
          <p className={styles.originBody}>
            I set the bar for a <em>good</em> demonstration with the AI
            engineers. The team still runs on it.
          </p>
        </section>

        {/* ── Data quality ─────────────────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="quality-h">
          <h2 id="quality-h" className={styles.sectionLabel}>
            Data Quality
          </h2>
          <p className={styles.result}>
            A demo has to be good in general, and good for what the engineer
            wants. A dedicated annotation team checks.
          </p>
          <p className={styles.score}>
            2.74<span> / 3</span>
          </p>
          <ul className={styles.scores}>
            {scores.map((s) => (
              <li key={s.name} className={styles.scoreRow}>
                {s.name}
                <span className={styles.track} aria-hidden="true">
                  <span style={{ width: `${(s.score / 3) * 100}%` }} />
                </span>
                <span className={styles.scoreValue}>{s.score}</span>
              </li>
            ))}
          </ul>
          <p className={styles.itemDesc}>
            My average across all my demos. The team I built from zero averages
            2.41.
          </p>
        </section>

        {/* ── Leading the team ─────────────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="team-h">
          <h2 id="team-h" className={styles.sectionLabel}>
            Leading the Team
          </h2>
          <p className={styles.result}>
            From everyone&apos;s own way to one shared way.
          </p>
          <div className={styles.lead}>
            <div className={styles.panel}>
              <Untangle />
            </div>
            <div className={styles.team}>
              {team.map((t) => (
                <div key={t.title}>
                  <h3 className={styles.itemTitle}>{t.title}</h3>
                  <p className={styles.itemDesc}>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Bridging both sides ──────────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="bridge-h">
          <h2 id="bridge-h" className={styles.sectionLabel}>
            Bridging Both Sides
          </h2>
          <div className={styles.systems}>
            {bridge.map((b) => (
              <div key={b.title} className={styles.system}>
                <div className={styles.panel}>{b.visual}</div>
                <div>
                  <h3 className={styles.itemTitle}>{b.title}</h3>
                  <p className={styles.itemDesc}>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Process ──────────────────────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="process-h">
          <h2 id="process-h" className={styles.sectionLabel}>
            Running a Project
          </h2>
          <p className={styles.result}>
            Scope to Build took engineers 2–3 weeks. Now it takes{" "}
            <strong>2 days</strong>.
          </p>
          <ol className={styles.steps}>
            {process.map((step) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.wrap} aria-hidden="true">
                  <span className={styles.wrapHead} />
                </span>
                <div className={styles.card}>
                  {step.visual}
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  {step.details.map((d) => (
                    <p key={d.title} className={styles.detail}>
                      <strong>{d.title}</strong>
                      {d.desc}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Automating the day-to-day ────────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="systems-h">
          <h2 id="systems-h" className={styles.sectionLabel}>
            Automating the Day-to-Day
          </h2>
          <p className={styles.result}>
            I work the floor, so I hit the problems first. Then I build the fix.
          </p>
          <div className={`${styles.systems} ${styles.alternate}`}>
            {systems.map((sys) => (
              <div key={sys.title} className={styles.system}>
                <div className={styles.panel}>{sys.visual}</div>
                <div>
                  <h3 className={styles.itemTitle}>{sys.title}</h3>
                  <p className={styles.itemDesc}>{sys.desc}</p>
                  {sys.tech && <span className={`caption ${styles.systemTech}`}>{sys.tech}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Closing statement (peak-end) ─────────────────────────────── */}
        <div className={styles.closing}>
          <p className={styles.closingText}>
            I still run a controller. I lead the team, build the
            tools, and use them too.
          </p>
        </div>

        {/* ── Contact ──────────────────────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="ct-h">
          <h2 id="ct-h" className={styles.sectionLabel}>
            Building something? Let&apos;s talk.
          </h2>
          <a
            className={styles.ctaEmail}
            href="mailto:jonathangoenadibrata@gmail.com"
          >
            jonathangoenadibrata@gmail.com
          </a>
          <ul className={styles.ctaSocials}>
            <li>
              <a href={RESUME} download className={styles.ctaSocial}>
                Resume <span aria-hidden="true">↓</span>
              </a>
            </li>
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ctaSocial}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className={styles.footer}>
          <span className="caption">Jonathan Goenadibrata · 2026</span>
        </footer>
      </main>
    </>
  );
}
