export interface ProjectData {
  id: string;
  num: string;
  category: string;
  name: string;
  client: string;
  role: string;
  year: string;
  software: string;
  description: string;
  highlights: string[];
  link: string;
  media: {
    heroImage: string;
    thumbnail1: string;
    thumbnail2: string;
    // Optional: provide a demo video URL (YouTube, Vimeo, or raw mp4) shown as a link in modal
    videoUrl?: string;
    // Optional: provide a project video (mp4/webm) to display instead of or alongside images
    // When set, this replaces the hero image area with an embedded video player
    heroVideo?: string;
  };
}

// ----------------------------------------------------------------------
// EDIT THIS FILE TO UPDATE PROJECT DETAILS, IMAGES, DEMO LINKS, OR VIDEOS
// ----------------------------------------------------------------------

export const projectsData: ProjectData[] = [
  {
    id: "project-1",
    num: "01",
    category: "AI Startup",
    name: "Edit AI",
    client: "Own Startup",
    role: "Founder & Lead AI Engineer",
    year: "2025",
    software: "React, Python, OpenCV, LLMs, Tailwind",
    description: "An AI video editor that fully automates text-to-video and talking-head video editing. It intelligently adds overlays, sound effects, and auto-selects visual layouts driven entirely by AI speech-to-text and NLP subtitle analysis.",
    highlights: [
      "End-to-End text-to-video capability",
      "Automated b-roll & audio matching",
      "Intelligent smart layout selection"
    ],
    link: "https://business.editai.in",
    media: {
      heroImage: "/assets/projects/edit-ai/thumb1.jpg",
      heroVideo: "https://www.youtube.com/embed/eigWoK4xDLc?si=ig4INm5_GnH_IFTt",
      thumbnail1: "/assets/projects/edit-ai/thumb1.jpg",
      thumbnail2: "/assets/projects/edit-ai/thumb2.jpg",
    }
  },
  {
    id: "project-2",
    num: "02",
    category: "Full scale CRM & AI",
    name: "AutoCRM Pipeline",
    client: "ConsultAdd",
    role: "AI Automation Specialist",
    year: "2025",
    software: "Salesforce, Python, OpenAI API, WhatsApp API",
    description: "A comprehensive AI-driven CRM implementation. Fully automated pipelines including email-to-task parsing, automated project assignments, generative sales operations, automated invoicing, quote generation, and notes-to-database logic.",
    highlights: [
      "Zero-touch email to task routing",
      "Automated financial ledger & invoices",
      "Seamless client pipeline control"
    ],
    link: "https://d3g5i5aolp5w55.cloudfront.net/",
    media: {
      heroImage: "/assets/projects/autocrm/hero.jpg",
      thumbnail1: "/assets/projects/autocrm/thumb1.jpg",
      thumbnail2: "/assets/projects/autocrm/thumb2.jpg",
    }
  },
  {
    id: "project-3",
    num: "03",
    category: "EdTech Platform",
    name: "AI Study Planner",
    client: "Freelance",
    role: "Full-Stack AI Developer",
    year: "2026",
    software: "React, Node.js, Discord API, GenAI",
    description: "Developed a centralized mentor booking portal with embedded AI study planners. Integrated multi-channel Discord bots to automate scheduling, sync student reminders, and automatically dispatch study materials.",
    highlights: [
      "Automated mentor booking sync",
      "Smart Discord bot automation",
      "Generative student study paths"
    ],
    link: "https://frontend-mentormee.vercel.app/",
    media: {
      heroImage: "/assets/projects/ai-study-planner/hero.jpg",
      thumbnail1: "/assets/projects/ai-study-planner/thumb1.jpg",
      thumbnail2: "/assets/projects/ai-study-planner/thumb2.jpg",
    }
  },
  {
    id: "project-4",
    num: "04",
    category: "Automated Tech",
    name: "Jewelry Billing Hub",
    client: "Retail Enterprise",
    role: "System Architect",
    year: "2026",
    software: "Next.js, Tailwind, PostgreSQL, WhatsApp API",
    description: "End-to-end retail software for seamless branch operations. Features live inventory sync, customer credit management, automated barcode generation & scanning, instant digital billing, and direct WhatsApp invoice delivery.",
    highlights: [
      "Hardware-linked barcode scanner support",
      "Automated WhatsApp digital invoices",
      "Unified multi-branch credit system"
    ],
    link: "https://jewelry-shop-management-system-732109632718.us-west1.run.app/",
    media: {
      heroImage: "/assets/projects/jewelry-billing/hero.jpg",
      heroVideo: "https://www.youtube.com/embed/aHD9b2kP3lY?si=VtT8Exl8j2ygqLoD",
      thumbnail1: "/assets/projects/jewelry-billing/thumb1.jpg",
      thumbnail2: "/assets/projects/jewelry-billing/thumb2.png",
    }
  }
];
