export type Project = {
  name: string;
  industry: string;
  kind: string;
  desc: string;
  tech: string[];
  features?: string[];
  outcomes?: string[];
  image: string;
};

const all: Project[] = [
  {
    name: "MockAI",
    industry: "AI · Education",
    kind: "AI Interview Evaluation Platform",
    desc: "AI-powered mock interview platform that evaluates candidates using speech analysis, facial expression analysis, NLP, confidence scoring, and performance analytics.",
    tech: ["React", "FastAPI", "Python", "MongoDB Atlas", "BERT NLP", "DeepFace"],
    features: [
      "AI interview scoring",
      "Facial emotion analysis",
      "Speech-to-text processing",
      "Confidence tracking",
      "Performance reports"
    ],
    outcomes: ["Reduced manual interview screening by 70%", "Automated candidate evaluation workflow"],
    image: "/projects/mockai.webp"
  },
  {
    name: "EduCart",
    industry: "E-commerce",
    kind: "Full Stack E-Commerce Platform",
    desc: "Modern e-commerce platform designed for students with authentication, product management, SEO optimization, AI-powered assistance, cart management, and order tracking.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "Tailwind"],
    features: [
      "Admin dashboard",
      "Product management",
      "Shopping cart",
      "Order tracking",
      "SEO automation",
      "AI assistant"
    ],
    outcomes: ["Increased sales conversion by 25%", "Reduced order processing time by 40%"],
    image: "/projects/educart.webp"
  },
  {
    name: "NeuralPay",
    industry: "FinTech",
    kind: "SaaS · Billing Platform",
    desc: "A high-performance programmable billing engine built to process thousands of subscription events per minute with flawless accuracy, reducing failed renewals by 62%.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Stripe"],
    features: ["Idempotent Webhooks", "Real-time Metrics", "Dynamic Proration", "Automated Dunning"],
    outcomes: ["Reduced failed renewals by 62%", "Increased operational efficiency by 60%"],
    image: "/projects/neuralpay.webp"
  },
  {
    name: "Cortex Mesh",
    industry: "AI infrastructure",
    kind: "AI · Distributed Infrastructure",
    desc: "A distributed LLM inference fabric that intelligently routes workloads across a heterogeneous cluster of GPUs, maximizing throughput and reducing cost-per-token.",
    tech: ["Python", "FastAPI", "Kubernetes", "gRPC", "vLLM"],
    features: ["Dynamic Batching", "Cost-aware Routing", "Auto-scaling Pools", "Model Caching"],
    outcomes: ["Reduced processing time by 50%", "Lowered compute costs by 40%"],
    image: "/projects/cortex.webp"
  },
  {
    name: "Synthwave",
    industry: "Data",
    kind: "Analytics · Real-time Engine",
    desc: "A sub-second analytics engine ingesting high-volume event streams to power live operational dashboards and anomaly detection for enterprise organizations.",
    tech: ["TypeScript", "Kafka", "ClickHouse", "React", "WebSocket"],
    features: ["Live Geographic Maps", "Anomaly Detection", "Custom Aggregations", "Role-based Access"],
    outcomes: ["Achieved sub-second real-time latency", "Scaled to process 1M+ events per minute"],
    image: "/projects/synthwave.webp"
  },
  {
    name: "PulseFit ERP",
    industry: "Fitness",
    kind: "SaaS · Fitness Management",
    desc: "Comprehensive gym management platform handling member subscriptions, trainer scheduling, automated check-in access control, and revenue analytics for modern fitness centers.",
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind", "Stripe"],
    features: ["Member Portal", "Automated Billing", "Class Scheduling", "Attendance Tracking", "Financial Reports"],
    outcomes: ["Increased member retention by 35%", "Automated 85% of check-in operations"],
    image: "/projects/gym-management-system.webp"
  },
  {
    name: "TuneBox Studio",
    industry: "Media",
    kind: "Web Application · Audio Streaming",
    desc: "Low-latency audio streaming and collaboration suite empowering music producers to share stems, sync tracks in real-time, and manage studio production workflow.",
    tech: ["React", "WebAudio API", "TypeScript", "Node.js", "AWS S3"],
    features: ["Multi-track Player", "Real-time Waveforms", "Stem Separation", "Cloud Storage", "Collaboration Tools"],
    outcomes: ["Streamlined audio feedback loop by 50%", "Handled 100K+ track uploads"],
    image: "/projects/tunebox.webp"
  },
  {
    name: "FrameGrill Hub",
    industry: "Hospitality",
    kind: "E-Commerce · Digital Ordering",
    desc: "Interactive restaurant management and online ordering system featuring real-time kitchen display screens, automated table reservations, and customer loyalty management.",
    tech: ["Next.js", "Express", "MongoDB", "Tailwind", "WebSocket"],
    features: ["QR Table Ordering", "Kitchen Display Sync", "Loyalty Rewards", "Menu Management", "Analytics Dashboard"],
    outcomes: ["Reduced order wait times by 30%", "Boosted repeat customer visits by 40%"],
    image: "/projects/framegrill.webp"
  },
  {
    name: "Oh My Fries",
    industry: "Hospitality",
    kind: "Mobile App · Quick Service Dining",
    desc: "Vibrant fast-casual food delivery and loyalty application featuring live driver tracking, location-based geofenced offers, and instant mobile checkout.",
    tech: ["React Native", "TypeScript", "Node.js", "Firebase", "Stripe"],
    features: ["Geofenced Discounts", "Live Driver Tracking", "In-App Payments", "Push Notifications", "Custom Combos"],
    outcomes: ["Achieved 4.8★ app store rating", "Increased mobile order volume by 65%"],
    image: "/projects/oh-my-fries.webp"
  },
  {
    name: "EdilVista",
    industry: "Construction",
    kind: "Enterprise Cloud · Civil Engineering",
    desc: "Bespoke construction management suite for tracking multi-site project timelines, material supply chains, compliance safety reporting, and heavy equipment allocation.",
    tech: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
    features: ["3D BIM Viewer", "Subcontractor Portal", "Material Inventory", "Safety Compliance", "Budget Variance"],
    outcomes: ["Lowered material wastage by 22%", "Optimized site scheduling efficiency"],
    image: "/projects/italian-construction.webp"
  },
  {
    name: "ApexInventory Hub",
    industry: "Retail · Logistics",
    kind: "SaaS · Supply Chain Logistics",
    desc: "Enterprise inventory management software with automated stock reordering, barcode and RFID scanning support, and multi-warehouse synchronization.",
    tech: ["React", "Node.js", "GraphQL", "Redis", "Docker"],
    features: ["Barcode Scanning", "Multi-warehouse Sync", "Predictive Stocking", "Supplier Integrations", "Audit Logs"],
    outcomes: ["Eliminated stockouts by 80%", "Reduced inventory auditing time by 60%"],
    image: "/projects/inventory-system.webp"
  }
];

// Order shown on the homepage.
const order = ["MockAI", "EduCart", "PulseFit ERP", "FrameGrill Hub", "Oh My Fries", "EdilVista", "NeuralPay", "Cortex Mesh", "Synthwave", "TuneBox Studio", "ApexInventory Hub"];

export const projects: Project[] = order.map((n) => all.find((p) => p.name === n)).filter((p): p is Project => !!p);
