import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, LayoutGrid, Workflow } from "lucide-react";
import WorkspacePreview from "./WorkspacePreview";
import styles from "./hero.module.css";

const workflow = [
  { title: "Capture the idea", description: "Give every thought a home in a shared document.", icon: FileText },
  { title: "Make it visible", description: "Connect ideas and map the bigger picture on a canvas.", icon: Workflow },
  { title: "Move work forward", description: "Organize priorities and track progress in one workspace.", icon: LayoutGrid },
];

export default function Hero() {
  return (
    <main className={styles.landing}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> The collaborative AI workspace</p>
            <h1 id="hero-title" className={styles.headline}>
              Make room <br className={styles.desktopBreak} />
              for <em>big ideas.</em>
            </h1>
            <p className={styles.description}>
              Bring your notes, visual thinking, and team projects into one
              space. Turn scattered ideas into a clear plan, with AI built
              into the way you work.
            </p>
            <div className={styles.actions}>
              <Link href="/dashboard" className={styles.primaryButton}>
                Open your workspace <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a href="#product" className={styles.secondaryButton}>
                Explore the workspace <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className={styles.featureHints} aria-label="Workspace features">
              <span><FileText size={15} aria-hidden="true" /> Documents</span>
              <span><Workflow size={15} aria-hidden="true" /> Visual canvas</span>
              <span><LayoutGrid size={15} aria-hidden="true" /> Projects</span>
            </div>
          </div>
          <div id="product" className={styles.heroVisual}>
            <WorkspacePreview />
            <p className={styles.previewCaption}>An interactive concept preview of the Synvora workspace.</p>
          </div>
        </div>
      </section>
      <section id="how-it-works" className={styles.workflow} aria-label="How Synvora works">
        <div className={styles.workflowIntro}>
          <p>From thought to action</p>
          <h2>A little less scattered.<br />A lot more connected.</h2>
        </div>
        {workflow.map(({ title, description, icon: Icon }) => (
          <article className={styles.workflowItem} key={title}>
            <Icon size={20} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
