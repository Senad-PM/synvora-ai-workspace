// Marketing copy and illustrative product data live here, away from the JSX.
export const landing = {
  hero: {
    eyebrow: "The collaborative AI workspace",
    headline: ["Make room", "for", "big ideas."],
    description:
      "Bring your notes, visual thinking, and team projects into one space. Turn scattered ideas into a clear plan, with AI built into the way you work.",
    primaryAction: { label: "Open your workspace", href: "/dashboard" },
    secondaryAction: { label: "Explore the workspace", href: "#product" },
    featureHints: [
      { id: "doc", label: "Documents" },
      { id: "canvas", label: "Visual canvas" },
      { id: "board", label: "Projects" },
    ],
    previewCaption: "An interactive concept preview of the Synvora workspace.",
  },
  audience: {
    title: "Built for the way you work",
    groups: [
      { id: "teams", label: "Product teams" },
      { id: "founders", label: "Founders" },
      { id: "solo", label: "Solo builders" },
      { id: "agencies", label: "Agencies" },
      { id: "consultants", label: "Consultants" },
    ],
  },
  features: {
    headline: "One agent. One workspace. Your whole team.",
    description:
      "Three connected surfaces for thinking, creating and delivering together. Explore the experience we're building for Synvora.",
    items: [
      {
        id: "canvas",
        label: "Canvas",
        title: "Think in connections.",
        description:
          "A limitless whiteboard for turning ideas into clear visual systems. Ask the agent to build a diagram with shapes and connections, then refine it right where you're working.",
        bullets: [
          "Create flowcharts, ERDs, architecture diagrams and org charts.",
          "Build diagrams shape by shape, with meaningful connections.",
          "Ask the agent to edit or extend an existing diagram in place.",
        ],
      },
      {
        id: "doc",
        label: "Docs",
        title: "Give every idea a voice.",
        description:
          "A flexible block editor for turning visual thinking into structured documents. Develop a written spec from your canvas, polish a draft, or turn notes into a concise summary.",
        bullets: [
          "Turn diagrams into written specifications and project notes.",
          "Rewrite, summarize or expand selected sections with AI.",
          "Organize ideas in editable blocks, alongside your workspace.",
        ],
      },
      {
        id: "board",
        label: "Team board",
        title: "Keep everyone in the loop.",
        description:
          "A shared Kanban view of your organization's workspaces. See what needs attention, what's moving and what's finished, with live collaboration planned for teammates.",
        bullets: [
          "Manage workspaces across To do, In progress and Done.",
          "See progress across the whole organization at a glance.",
          "Work together with real-time presence and live cursors.",
        ],
      },
    ],
    previewLabel: "Concept preview",
  },
  workflow: {
    eyebrow: "From thought to action",
    title: ["A little less scattered.", "A lot more connected."],
    items: [
      { id: "doc", title: "Capture the idea", description: "Give every thought a home in a shared document." },
      { id: "canvas", title: "Make it visible", description: "Connect ideas and map the bigger picture on a canvas." },
      { id: "board", title: "Move work forward", description: "Organize priorities and track progress in one workspace." },
    ],
  },
  preview: {
    windowTitle: "Synvora / Studio workspace",
    label: "Preview",
    studio: "Studio",
    team: "Team workspace",
    project: "Launch plan",
    description: "Make the next big thing happen.",
    workspaceLabel: "WORKSPACE",
    projectLabel: "PROJECT",
    breadcrumb: "Workspace",
    members: ["AM", "JL"],
    sample: "Sample workspace",
    footer: "Ideas → plans",
    views: [
      { id: "board", label: "Board" },
      { id: "doc", label: "Document" },
      { id: "canvas", label: "Canvas" },
      { id: "ai", label: "AI" },
    ],
    columns: [
      { name: "To do", color: "#a1a1aa", tasks: [{ name: "Collect references", tag: "Research" }, { name: "Outline the launch", tag: "Planning" }] },
      { name: "In progress", color: "#c4b5fd", tasks: [{ name: "Build concept map", tag: "Design" }, { name: "Draft product story", tag: "Writing" }] },
      { name: "Done", color: "#6ee7b7", tasks: [{ name: "Define project goals", tag: "Strategy" }] },
    ],
    completed: "Completed",
    doc: {
      meta: "Project notes",
      title: "Launch direction",
      description: "Build a workspace that helps people move from a rough thought to a clear direction.",
      subtitle: "What we want to achieve",
      items: ["Define the audience and the problem.", "Gather inspiration in one place.", "Turn the insights into a launch plan."],
    },
    canvas: {
      center: "Launch idea",
      branches: ["Research", "Design", "Execution"],
      caption: "Connect the pieces before you plan the work.",
    },
    ai: {
      title: "Workspace assistant",
      prompt: "Turn our project notes into clear next steps.",
      response: "Here’s a possible starting point:",
      steps: ["Align on the launch goal.", "Collect references and map the concept.", "Assign the next milestone to the team."],
      note: "Illustrative AI response · not a live assistant",
    },
  },
  mockups: {
    canvas: {
      title: "Onboarding flow",
      toolbar: ["Select", "Shape", "Connect"],
      start: "New user",
      decision: "Has an account?",
      yes: "Yes",
      no: "No",
      signIn: "Sign in",
      signUp: "Create account",
      finish: "Open workspace",
      prompt: "Add a sign-up path to this flow.",
      response: "Added two paths to the workspace.",
    },
    doc: {
      title: "Workspace launch spec",
      breadcrumb: "Studio / Product",
      heading: "Workspace launch spec",
      description: "A shared place for teams to organize ideas and move from planning to delivery.",
      subtitle: "Success criteria",
      items: ["Create a workspace", "Invite collaborators", "Publish the first document"],
      prompt: "Summarize the launch requirements.",
      summary: "Launch with a shared workspace, team access, and an editable document.",
      selection: "AI summary",
    },
    board: {
      title: "Studio team",
      description: "Workspaces",
      columns: [
        { name: "To do", color: "#a1a1aa", tasks: [{ name: "Brand exploration", tag: "Design", initials: "JL" }, { name: "User research", tag: "Discovery", initials: "AM" }] },
        { name: "In progress", color: "#a78bfa", tasks: [{ name: "Launch plan", tag: "Product", initials: "AM" }, { name: "Website refresh", tag: "Design", initials: "JL" }] },
        { name: "Done", color: "#6ee7b7", tasks: [{ name: "Project brief", tag: "Planning", initials: "RS" }] },
      ],
      members: ["AM", "JL", "RS"],
      presence: ["Amira", "Jordan"],
      note: "Illustrative live presence",
    },
  },
} as const;

export type SurfaceId = (typeof landing.features.items)[number]["id"];
