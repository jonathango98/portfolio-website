import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hairline from "@/components/Hairline";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { SITE_URL } from "@/app/site";

const LIVE_URL = "https://claudeville.netlify.app";
const REPO_URL = "https://github.com/jonathango98/claudeville";

const description =
  "A Mac app that shows your Claude Code sessions as robots in a house. Each project gets a room. Click a robot to open its conversation.";

const heroImage = {
  url: "/images/claudeville/house.png",
  width: 1600,
  height: 912,
  alt: "Claudeville showing five project rooms with a robot for each Claude Code session",
};

export const metadata: Metadata = {
  title: "Claudeville",
  description,
  alternates: {
    canonical: "/claudeville",
  },
  openGraph: {
    title: "Claudeville — Jonathan Goenadibrata",
    description,
    url: "/claudeville",
    images: [heroImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claudeville — Jonathan Goenadibrata",
    description,
    images: [heroImage.url],
  },
};

const pageUrl = `${SITE_URL}/claudeville`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Claudeville", item: pageUrl },
      ],
    },
    {
      "@type": "SoftwareApplication",
      name: "Claudeville",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS",
      license: "https://opensource.org/license/mit",
      description,
      url: pageUrl,
      image: `${SITE_URL}${heroImage.url}`,
      author: { "@id": `${SITE_URL}/#person` },
      creator: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      inLanguage: "en-US",
    },
  ],
};

const heroMeta = [
  { label: "Platform", value: "Mac" },
  { label: "Built with", value: "Electron" },
  { label: "License", value: "Open source, MIT" },
];

// Crops of the app's own screenshot.
const states = [
  { src: "/images/claudeville/needs-you.png", title: "Needs you", desc: "The room gets a red outline." },
  { src: "/images/claudeville/working.png", title: "Working", desc: "A yellow dot beside its name." },
  { src: "/images/claudeville/idle.png", title: "Idle", desc: "Its robot takes a rest." },
];

const install = `git clone ${REPO_URL}.git
cd claudeville
npm install
npm run app
open dist/Claudeville-darwin-*/Claudeville.app`;

export default function ClaudevillePage() {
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

        <header className={styles.hero}>
          <div className={styles.heroMain}>
            <div>
              <h1 className={styles.heroTitle}>Claudeville</h1>
              <p className={styles.heroSub}>
                A Mac app that shows your Claude Code sessions as robots in a
                house.
              </p>
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.siteButton}
              >
                Try the demo <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className={styles.heroFigure}>
              <Hairline name="claudeville" label="A room with three robots: one at a desk, one on a sofa, and one on the rug with a speech bubble" />
            </div>
          </div>
          <dl className={styles.heroMeta}>
            {heroMeta.map((m) => (
              <div key={m.label}>
                <dt className={`label ${styles.heroMetaLabel}`}>{m.label}</dt>
                <dd className={styles.heroMetaValue}>{m.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className={styles.section} aria-labelledby="house-h">
          <h2 id="house-h" className={styles.sectionLabel}>
            Every project gets a room. Every session gets a robot.
          </h2>
          <Image
            src={heroImage.url}
            alt={heroImage.alt}
            width={heroImage.width}
            height={heroImage.height}
            sizes="(max-width: 880px) 100vw, 840px"
            className={styles.shot}
          />
        </section>

        <section className={styles.section} aria-labelledby="states-h">
          <h2 id="states-h" className={styles.sectionLabel}>
            See who needs you
          </h2>
          <ul className={styles.states}>
            {states.map((s) => (
              <li key={s.title}>
                <Image
                  src={s.src}
                  alt={`A Claudeville room, ${s.title.toLowerCase()}`}
                  width={510}
                  height={418}
                  sizes="(max-width: 680px) 100vw, 270px"
                  className={styles.shot}
                />
                <h3 className={styles.stateTitle}>{s.title}</h3>
                <p className={styles.stateDesc}>{s.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="how-h">
          <h2 id="how-h" className={styles.sectionLabel}>
            How it works
          </h2>
          <ol className={styles.flow}>
            <li className={styles.node}>
              <span className={styles.nodeTitle}>Claude Code</span>
              <span className={`caption ${styles.nodeDesc}`}>Lists its sessions</span>
            </li>
            <li className={`${styles.node} ${styles.nodeCore}`}>
              <span className={styles.nodeTitle}>Claudeville</span>
              <span className={`caption ${styles.nodeDesc}`}>Folder picks the room, status picks the mood</span>
            </li>
            <li className={styles.node}>
              <span className={styles.nodeTitle}>Your click</span>
              <span className={`caption ${styles.nodeDesc}`}>Opens the conversation</span>
            </li>
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="install-h">
          <h2 id="install-h" className={styles.sectionLabel}>
            Install
          </h2>
          <p className={styles.note}>
            Needs a Mac, Node 22.12 or newer, and Claude Code signed in.
          </p>
          <pre className={styles.code} tabIndex={0} aria-label="Install commands">
            <code>{install}</code>
          </pre>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.siteButton}
          >
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
          <p className={`caption ${styles.disclaimer}`}>
            Unofficial. Not made or endorsed by Anthropic.
          </p>
        </section>

        <footer className={styles.footer}>
          <span className="caption">Jonathan Goenadibrata · 2026</span>
        </footer>
      </main>
    </>
  );
}
