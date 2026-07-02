import { Service } from "./types";

export const SERVICES: Service[] = [
  {
    id: "hero",
    title: "Enterprise Software Solutions",
    subtitle: "Trayetics Digital Core",
    description: "Trayetics engineers scalable, resilient, and intelligent digital systems that power global enterprises. We merge deep technical craftsmanship with high-impact corporate performance.",
    bullets: [
      "Custom Enterprise Architectures",
      "Global Infrastructure Alignment",
      "Robust Legacy Modernization",
      "Elite Software Engineering"
    ],
    techStack: ["TypeScript", "Node.js", "Go", "GraphQL"],
    metrics: [
      { value: "99.99%", label: "System Uptime" },
      { value: "15+", label: "Global Verticals" },
      { value: "250M+", label: "API Requests/Day" }
    ]
  },
  {
    id: "development",
    title: "Custom Web & Mobile",
    subtitle: "Fluid Digital Interfaces",
    description: "We design and build immersive, high-performance web applications and mobile portals. Our systems deliver lightning-fast response times, flawless security, and pristine interactive design.",
    bullets: [
      "Full-Stack Web Engineering",
      "Native iOS & Android Portals",
      "Creative WebGL & Interactive UI",
      "High-Conversion UX Systems"
    ],
    techStack: ["React", "Swift", "Kotlin", "Three.js", "TailwindCSS"],
    metrics: [
      { value: "60fps", label: "Render Target" },
      { value: "120ms", label: "Avg Load Time" },
      { value: "4.8★", label: "App Store Rating" }
    ]
  },
  {
    id: "cloud",
    title: "Cloud Migration & DevOps",
    subtitle: "Elastic Cloud Infrastructure",
    description: "Modernize your legacy software suite and migrate safely to serverless or containerized cloud infrastructures. We engineer automated CI/CD pipelines, robust monitoring, and secure AWS/GCP architectures.",
    bullets: [
      "Monolith to Microservices",
      "Zero-Downtime Migration",
      "Kubernetes & Container Orchestration",
      "Automated Infrastructure (IaC)"
    ],
    techStack: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    metrics: [
      { value: "85%", label: "Deployment Speed" },
      { value: "50%", label: "Cost Reduction" },
      { value: "SecOps", label: "Certified Compliance" }
    ]
  },
  {
    id: "ai",
    title: "Agentic & Generative AI",
    subtitle: "Autonomous Cognitive Engines",
    description: "Incorporate intelligent decision-making systems into your business flows. We train domain-specific custom models, implement Agentic RAG frameworks, and build self-improving automation agents.",
    bullets: [
      "Autonomous Agent Swarms",
      "Custom LLM Fine-Tuning & RAG",
      "Predictive Machine Learning Pipelines",
      "Advanced Natural Language Processing"
    ],
    techStack: ["Gemini API", "PyTorch", "LangChain", "Vector Databases", "Python"],
    metrics: [
      { value: "10x", label: "Workflow Velocity" },
      { value: "98%", label: "Inference Accuracy" },
      { value: "Realtime", label: "Contextual Memory" }
    ]
  },
  {
    id: "contact",
    title: "Let's Connect",
    subtitle: "Enterprise Portal Uplink",
    description: "Initiate project parameters. Our executive consultants will establish contact within 12 standard operating hours to conduct an architectural audit.",
    bullets: [
      "Direct Consultations",
      "NDA Assured Pipelines",
      "Architectural Auditing",
      "Custom Cost Matrix"
    ],
    techStack: ["TLS 1.3 Secure", "AES-256 Encrypted", "Real-time Relational Link"],
    metrics: [
      { value: "12hr", label: "Response SLA" },
      { value: "Symmetric", label: "Encryption Key" },
      { value: "Global", label: "Scale Delivery" }
    ]
  }
];
