"use client";

import { useId, useState } from "react";
import {
  ArrowUpRight, Check, ChevronDown, ChevronRight, Circle, FileText,
  LayoutGrid, Layers, Sparkles, Workflow,
} from "lucide-react";
import styles from "./hero.module.css";

const views = [
  { id: "board", label: "Board", icon: LayoutGrid },
  { id: "doc", label: "Document", icon: FileText },
  { id: "canvas", label: "Canvas", icon: Workflow },
  { id: "ai", label: "AI", icon: Sparkles },
] as const;

type View = (typeof views)[number]["id"];

const columns = [
  { name: "To do", color: "#a1a1aa", tasks: [{ name: "Collect references", tag: "Research" }, { name: "Outline the launch", tag: "Planning" }] },
  { name: "In progress", color: "#c4b5fd", tasks: [{ name: "Build concept map", tag: "Design" }, { name: "Draft product story", tag: "Writing" }] },
  { name: "Done", color: "#6ee7b7", tasks: [{ name: "Define project goals", tag: "Strategy" }] },
];

function Board() {
  return (
    <div className={styles.board}>
      {columns.map((column) => (
        <div className={styles.boardColumn} key={column.name}>
          <div className={styles.columnTitle}>
            <span className={styles.statusDot} style={{ background: column.color }} />
            {column.name}<small>{column.tasks.length}</small>
          </div>
          {column.tasks.map((task) => (
            <div className={styles.task} key={task.name}>
              <span className={styles.taskTag}>{task.tag}</span>
              <strong>{task.name}</strong>
              <span className={styles.taskFooter}>
                {column.name === "Done" ? <Check size={12} /> : <Circle size={10} />}
                {column.name === "Done" ? "Completed" : "Launch plan"}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function DocumentPreview() {
  return (
    <div className={styles.documentPreview}>
      <p className={styles.docMeta}><FileText size={14} /> Project notes</p>
      <h3>Launch direction</h3>
      <p>Build a workspace that helps people move from a rough thought to a clear direction.</p>
      <h4>What we want to achieve</h4>
      <ul>
        <li><Check size={15} /> Define the audience and the problem.</li>
        <li><Check size={15} /> Gather inspiration in one place.</li>
        <li><Circle size={13} /> Turn the insights into a launch plan.</li>
      </ul>
    </div>
  );
}

function CanvasPreview() {
  return (
    <div className={styles.canvasPreview}>
      <div className={styles.canvasCenter}><Layers size={18} /> Launch idea</div>
      <div className={styles.canvasBranches}>
        <div><FileText size={16} /> Research</div>
        <div><Workflow size={16} /> Design</div>
        <div><LayoutGrid size={16} /> Execution</div>
      </div>
      <p>Connect the pieces before you plan the work.</p>
    </div>
  );
}

function AiPreview() {
  return (
    <div className={styles.aiPreview}>
      <div className={styles.aiBubble}><Sparkles size={17} /> <strong>Workspace assistant</strong></div>
      <p className={styles.prompt}>Turn our project notes into clear next steps.</p>
      <div className={styles.aiResponse}>
        <p>Here’s a possible starting point:</p>
        <ol>
          <li>Align on the launch goal.</li>
          <li>Collect references and map the concept.</li>
          <li>Assign the next milestone to the team.</li>
        </ol>
      </div>
      <small>Illustrative AI response · not a live assistant</small>
    </div>
  );
}

export default function WorkspacePreview() {
  const [view, setView] = useState<View>("board");
  const panelId = useId();

  return (
    <div className={styles.preview}>
      <div className={styles.windowBar}>
        <div className={styles.windowDots} aria-hidden="true"><i /><i /><i /></div>
        <span className={styles.windowTitle}><Layers size={13} aria-hidden="true" /> Synvora / Studio workspace</span>
        <span className={styles.demoLabel}>Preview</span>
      </div>
      <div className={styles.workspace}>
        <aside className={styles.workspaceSidebar} aria-label="Example workspace">
          <div className={styles.workspaceBrand}>
            <span className={styles.workspaceMark}><Layers size={17} /></span>
            <span><strong>Studio</strong><small>Team workspace</small></span>
            <ChevronDown size={12} />
          </div>
          <span className={styles.sidebarLabel}>WORKSPACE</span>
          {views.map(({ id, label, icon: Icon }) => (
            <button type="button" key={id} aria-pressed={view === id} aria-controls={panelId}
              onClick={() => setView(id)} className={view === id ? styles.sidebarActive : styles.sidebarButton}>
              <Icon size={15} aria-hidden="true" /> {label}
            </button>
          ))}
          <div className={styles.sidebarProject}>
            <span className={styles.sidebarLabel}>PROJECT</span>
            <p><span /> Launch plan</p>
          </div>
        </aside>
        <div className={styles.workspaceMain}>
          <div className={styles.breadcrumb}>Workspace <ChevronRight size={12} /> Launch plan</div>
          <div className={styles.boardHeading}>
            <div><h2>Launch plan</h2><p>Make the next big thing happen.</p></div>
            <div className={styles.avatarStack} aria-label="Example team members">
              <span>AM</span><span>JL</span>
            </div>
          </div>
          <div className={styles.previewTabs} role="group" aria-label="Preview mode">
            {views.map(({ id, label, icon: Icon }) => (
              <button type="button" key={id} aria-pressed={view === id} aria-controls={panelId}
                className={view === id ? styles.tabActive : styles.tab}
                onClick={() => setView(id)}><Icon size={14} aria-hidden="true" /> {label}</button>
            ))}
          </div>
          <div id={panelId} className={styles.previewContent}>
            {view === "board" && <Board />}
            {view === "doc" && <DocumentPreview />}
            {view === "canvas" && <CanvasPreview />}
            {view === "ai" && <AiPreview />}
          </div>
        </div>
      </div>
      <div className={styles.previewFooter}>
        <span><i /> Sample workspace</span>
        <span>Ideas → plans <ArrowUpRight size={12} /></span>
      </div>
    </div>
  );
}
