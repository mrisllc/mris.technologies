import { 
  ServiceItem, 
  PortfolioItem, 
  TeamMember, 
  Testimonial, 
  JobOpening, 
  BlogPost, 
  PricingPlan, 
  Milestone 
} from './types';
import { HelpArticle, FAQItem, Tutorial, ProblemTicket } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'srv-cloud',
    icon: 'Cloud',
    category: 'Infrastructure',
    titleEn: 'Enterprise Cloud Architecture & DevOps',
    titleBn: 'এন্টারপ্রাইজ ক্লাউড আর্কিটেকচার ও ডেভঅপস',
    shortDescEn: 'Multi-region AWS/GCP/Azure Kubernetes clusters, infrastructure as code, automated CI/CD pipelines, and 99.99% high availability.',
    shortDescBn: 'মাল্টি-রিজিয়ন এডব্লিউএস/জিসিপি/অ্যাজুর কুবারনেটিস ক্লাস্টার, ইনফ্রাস্ট্রাকচার অ্যাজ কোড এবং ৯৯.৯৯% হাই-অ্যাভেইলেবিলিটি।',
    fullDescEn: 'We engineer resilient, self-healing cloud ecosystems tailored for high-volume enterprise traffic. From zero-downtime database migrations to containerized microservice orchestrations, our architects ensure optimal latency and cost-efficiency.',
    fullDescBn: 'উচ্চ ট্রাফিকের চাপ সামলাতে আমরা স্বয়ংক্রিয় ও স্থিতিস্থাপক ক্লাউড ইকোসিস্টেম তৈরি করি। জিরো-ডাউনটাইম ডেটাবেস মাইগ্রেশন থেকে শুরু করে কনটেইনারাইজড মাইক্রোসার্ভিস আর্কিটেকচার পর্যন্ত সব আমাদের দক্ষ টিম পরিচালনা করে।',
    featuresEn: [
      'Kubernetes (EKS/GKE) & Terraform Automation',
      'Automated Zero-Downtime Blue/Green Deployments',
      'Multi-Region Disaster Recovery & Backup Orchestration',
      'Real-Time Observability with Prometheus & Grafana',
      'Cost Optimization & Cloud Spend Reduction'
    ],
    featuresBn: [
      'কুবারনেটিস ও টেরাফর্ম ক্লাউড অটোমেশন',
      'জিরো-ডাউনটাইম ব্লু/গ্রিন ডিপ্লয়মেন্ট ব্যবস্থা',
      'মাল্টি-রিজিয়ন ব্যাকআপ ও ডিজাস্টার রিকভারি',
      'প্রমিথিউস ও গ্রাফানার মাধ্যমে সার্বক্ষণিক মনিটরিং',
      'ক্লাউড খরচ অপ্টিমাইজেশন ও সাশ্রয়ী আর্কিটেকচার'
    ],
    deliverablesEn: [
      'Production-Ready Infrastructure as Code Repositories',
      'Automated GitOps CI/CD Deployment Pipelines',
      'Comprehensive Cloud Security & Disaster Runbook'
    ],
    deliverablesBn: [
      'প্রোডাকশন-রেডি ইনফ্রাস্ট্রাকচার অ্যাজ কোড রিপোজিটরি',
      'স্বয়ংক্রিয় গিটঅপস সিআই/সিডি পাইপলাইন',
      'ক্লাউড সিকিউরিটি ও ডিজাস্টার রিকভারি গাইড'
    ],
    technologies: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'GCP', 'ArgoCD', 'Prometheus'],
    startingPriceEn: '$4,500 / mo',
    startingPriceBn: '৪,৫০০ ডলার / মাস',
    timelineEn: '2 - 6 Weeks',
    timelineBn: '২ - ৬ সপ্তাহ'
  },
  {
    id: 'srv-software',
    icon: 'Code2',
    category: 'Development',
    titleEn: 'Custom Enterprise Software & Web Applications',
    titleBn: 'কাস্টম এন্টারপ্রাইজ সফটওয়্যার ও ওয়েব অ্যাপ্লিকেশন',
    shortDescEn: 'Scalable distributed systems, high-throughput microservices, robust APIs, and modern responsive web frontends.',
    shortDescBn: 'স্কেলযোগ্য ডিস্ট্রিবিউটেড সিস্টেম, হাই-স্পিড মাইক্রোসার্ভিস, মজবুত এপিআই এবং আধুনিক ওয়েব ইন্টারফেস।',
    fullDescEn: 'We craft end-to-end mission-critical business platforms using modern frameworks, clean modular architectures, and domain-driven design principles for unparalleled maintainability and throughput.',
    fullDescBn: 'আমরা আধুনিক ফ্রেমওয়ার্ক এবং ডোমেন-ড্রিভেন ডিজাইন অনুসরণের মাধ্যমে দীর্ঘমেয়াদী এবং সহজে স্কেলযোগ্য কাস্টম বিজনেস প্ল্যাটফর্ম তৈরি করি।',
    featuresEn: [
      'Event-Driven Microservices Architecture',
      'High-Performance React & Next.js Single-Page Applications',
      'GraphQL & RESTful API Gateways with Rate Limiting',
      'Multi-Tenant Data Partitioning & RBAC Access Control',
      'Rigorous Automated End-to-End Test Suites'
    ],
    featuresBn: [
      'ইভেন্ট-ড্রিভেন মাইক্রোসার্ভিসেস আর্কিটেকচার',
      'হাই-পারফরম্যান্স রিঅ্যাক্ট ও নেক্সটজেএস ওয়েব অ্যাপ্লিকেশন',
      'গ্রাফকিউএল ও রেস্ট এপিআই গেটওয়ে',
      'মাল্টি-টেন্যান্ট ডেটা পার্টশনিং ও রোল-ভিত্তিক পারমিশন',
      'সম্পূর্ণ স্বয়ংক্রিয় টেস্ট কাভারেজ'
    ],
    deliverablesEn: [
      'Full Source Code with Enterprise Commercial Licensing',
      'OpenAPI 3.0 Interactive Documentation',
      'Performance Benchmark & Security Audit Certificate'
    ],
    deliverablesBn: [
      'পূর্ণ সোর্স কোড ও কমার্শিয়াল লাইসেন্স',
      'ওপেনএপিআই ৩.০ ডকুমেন্টেশন',
      'পারফরম্যান্স ও সিকিউরিটি অডিট সনদ'
    ],
    technologies: ['TypeScript', 'Node.js', 'React', 'Go', 'PostgreSQL', 'Redis', 'TailwindCSS'],
    startingPriceEn: '$8,000 / project',
    startingPriceBn: '৮,০০০ ডলার / প্রজেক্ট',
    timelineEn: '6 - 12 Weeks',
    timelineBn: '৬ - ১২ সপ্তাহ'
  },
  {
    id: 'srv-mobile',
    icon: 'Smartphone',
    category: 'Mobile',
    titleEn: 'Cross-Platform Mobile Ecosystems (iOS & Android)',
    titleBn: 'ক্রস-প্ল্যাটফর্ম মোবাইল ইকোসিস্টেম (আইওএস ও অ্যান্ড্রয়েড)',
    shortDescEn: 'Native-feel Flutter and React Native mobile applications with offline-first synchronization and hardware acceleration.',
    shortDescBn: 'ফ্লাটার ও রিঅ্যাক্ট নেটিভ মোবাইল অ্যাপস, অফলাইন সিঙ্ক এবং হাই-পারফরম্যান্স এক্সপেরিয়েন্স।',
    fullDescEn: 'From initial prototype to app store release and root debug package deployment, we build responsive, battery-optimized mobile applications that provide intuitive user experiences on both iOS and Android.',
    fullDescBn: 'প্রাথমিক প্রোটোটাইপ থেকে শুরু করে অ্যাপ স্টোর রিলিজ এবং রুট ডিবাগ এপিকে তৈরি পর্যন্ত সম্পূর্ণ স্মুথ ও আধুনিক মোবাইল অ্যাপ নির্মাণ।',
    featuresEn: [
      'Unified Codebase for iOS, Android, and Web',
      'Biometric Authentication & Hardware Security Module Integration',
      'Offline-First Local SQLite/Realm Database Sync',
      'Push Notifications & Deep Linking Architecture',
      'Automated App Store & Play Store CI/CD Pipelines'
    ],
    featuresBn: [
      'আইওএস ও অ্যান্ড্রয়েডের জন্য সমন্বিত কোডবেস',
      'বায়োমেট্রিক সিকিউরিটি ও ফেস-আইডি সাপোর্ট',
      'অফলাইন ডেটাবেস ক্যাশিং ও অটো-সিঙ্কিং',
      'পুশ নোটিফিকেশন ও ডিপ লিঙ্কিং ব্যবস্থা',
      'অ্যাপ স্টোর ও প্লে স্টোর স্বয়ংক্রিয় রিলিজ'
    ],
    deliverablesEn: [
      'App Store & Google Play Ready Binaries',
      'Synchronized Root Debug Package (app-debug.apk)',
      'Mobile SDK Architecture Documentation'
    ],
    deliverablesBn: [
      'প্লে স্টোর ও অ্যাপ স্টোর রেডি বিল্ড ফাইল',
      'সিঙ্ককৃত রুট প্যাকেজ (app-debug.apk)',
      'মোবাইল আর্কিটেকচার গাইড'
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Fastlane'],
    startingPriceEn: '$6,500 / project',
    startingPriceBn: '৬,৫০০ ডলার / প্রজেক্ট',
    timelineEn: '4 - 10 Weeks',
    timelineBn: '৪ - ১০ সপ্তাহ'
  },
  {
    id: 'srv-ai',
    icon: 'Sparkles',
    category: 'AI & Data',
    titleEn: 'Enterprise AI & Machine Learning Automation',
    titleBn: 'এন্টারপ্রাইজ এআই ও মেশিন লার্নিং অটোমেশন',
    shortDescEn: 'Custom Large Language Model (LLM) agents, retrieval-augmented generation (RAG), predictive analytics, and process automation.',
    shortDescBn: 'কাস্টম লার্জ ল্যাঙ্গুয়েজ মডেল (LLM) এজেন্ট, আরএজি সিস্টেম, প্রেডিক্টিভ অ্যানালিটিক্স ও অটোমেশন।',
    fullDescEn: 'Leverage the power of generative AI and enterprise machine learning securely. We build private RAG pipelines, fine-tuned proprietary models, and automated semantic workflow agents.',
    fullDescBn: 'আপনার ব্যবসায়িক তথ্যের সর্বোচ্চ গোপনীয়তা রক্ষা করে কাস্টম আরএজি পাইপলাইন, এআই চ্যাটবট এবং ব্যবসায়িক অটোমেশন এজেন্ট তৈরি করুন।',
    featuresEn: [
      'Private Enterprise RAG (Retrieval-Augmented Generation)',
      'Gemini 2.5 & OpenAI Model Orchestration & Guardrails',
      'Vector Database Integration (Pinecone, Qdrant, pgvector)',
      'Intelligent Document Processing & Data Extraction',
      'Predictive Business Intelligence & Churn Modeling'
    ],
    featuresBn: [
      'প্রাইভেট এন্টারপ্রাইজ আরএজি নলেজ পাইপলাইন',
      'জেমিনি ও ওপেনএআই মডেল ইন্টিগ্রেশন ও সিকিউরিটি',
      'ভেক্টর ডেটাবেস আর্কিটেকচার',
      'স্মার্ট ডকুমেন্ট প্রসেসিং ও ডেটা নিষ্কাশন',
      'প্রেডিক্টিভ বিজনেস ইন্টেলিজেন্স'
    ],
    deliverablesEn: [
      'Configured Vector Database & Embedding Pipelines',
      'Secured LLM Proxy Gateway with Rate Limits',
      'Custom Analytics & Model Accuracy Reports'
    ],
    deliverablesBn: [
      'ভেক্টর ডেটাবেস ও এম্বেডিং সিস্টেম',
      'সুরক্ষিত এলএলএম গেটওয়ে ও প্রক্সি',
      'অ্যানালিটিক্স ও অ্যাকুরেসি রিপোর্ট'
    ],
    technologies: ['Gemini API', 'LangChain', 'Python', 'pgvector', 'PyTorch', 'FastAPI'],
    startingPriceEn: '$7,500 / project',
    startingPriceBn: '৭,৫০০ ডলার / প্রজেক্ট',
    timelineEn: '4 - 8 Weeks',
    timelineBn: '৪ - ৮ সপ্তাহ'
  },
  {
    id: 'srv-security',
    icon: 'ShieldCheck',
    category: 'Cybersecurity',
    titleEn: 'Zero-Trust Cybersecurity & Compliance Auditing',
    titleBn: 'জিরো-ট্রাস্ট সাইবার সিকিউরিটি ও কমপ্লায়েন্স অডিট',
    shortDescEn: 'Penetration testing, SOC2 / HIPAA compliance roadmaps, vulnerability assessments, and automated security scanning.',
    shortDescBn: 'পেনিট্রেশন টেস্টিং, এসওসি২ ও এইচআইপিএএ কমপ্লায়েন্স, এবং সার্বক্ষণিক সিকিউরিটি স্ক্যানিং।',
    fullDescEn: 'Protect your enterprise assets with defense-in-depth methodologies. We conduct comprehensive white-box penetration testing and architect compliant cloud baselines.',
    fullDescBn: 'আপনার ডিজিটাল সম্পদকে হ্যাকার ও ডেটা ব্রিচ থেকে সুরক্ষিত রাখতে আধুনিক জিরো-ট্রাস্ট পদ্ধতি ও আন্তর্জাতিক সিকিউরিটি কমপ্লায়েন্স ফ্রেমওয়ার্ক।',
    featuresEn: [
      'Full-Scope Web & API Penetration Testing',
      'SOC2 Type II, ISO 27001, and HIPAA Readiness',
      'Identity & Access Management (IAM) Hardening',
      'Automated SAST & DAST CI/CD Pipeline Scanning',
      '24/7 Security Incident & Event Monitoring (SIEM)'
    ],
    featuresBn: [
      'ওয়েব ও এপিআই পেনিট্রেশন টেস্টিং',
      'আইএসও ২৭০০১ ও এসওসি২ কমপ্লায়েন্স রোডম্যাপ',
      'আইডি ও অ্যাক্সেস ম্যানেজমেন্ট সিকিউরিটি',
      'স্বয়ংক্রিয় সিকিউরিটি স্ক্যানিং পাইপলাইন',
      'সার্বক্ষণিক সাইবার থ্রেট মনিটরিং'
    ],
    deliverablesEn: [
      'Executive Security Audit & Vulnerability Report',
      'Remediation Code Patches & Implementation Guide',
      'Enterprise Compliance Verification Certificate'
    ],
    deliverablesBn: [
      'সম্পূর্ণ সিকিউরিটি অডিট ও রিস্ক রিপোর্ট',
      'বাগ ফিক্সিং প্যাচ ও ইমপ্লিমেন্টেশন কোড',
      'কমপ্লায়েন্স ভেরিফিকেশন সার্টিফিকেট'
    ],
    technologies: ['Vault', 'WAF', 'SonarQube', 'Trivy', 'OWASP ZAP', 'Snyk'],
    startingPriceEn: '$5,000 / audit',
    startingPriceBn: '৫,০০০ ডলার / অডিট',
    timelineEn: '2 - 4 Weeks',
    timelineBn: '২ - ৪ সপ্তাহ'
  },
  {
    id: 'srv-uiux',
    icon: 'Palette',
    category: 'Design',
    titleEn: 'Enterprise UI/UX Design & Design Systems',
    titleBn: 'এন্টারপ্রাইজ ইউআই/ইউএক্স ও ডিজাইন সিস্টেম',
    shortDescEn: 'Data-driven user research, high-fidelity prototypes, accessible Figma design systems, and seamless developer handoff.',
    shortDescBn: 'ব্যবহারকারী গবেষণা, দৃষ্টিনন্দন ইন্টারফেস, ফিগমা ডিজাইন সিস্টেম এবং ইউজার-ফ্রেন্ডলি অভিজ্ঞতা।',
    fullDescEn: 'We bridge complex engineering workflows with refined, human-centric design. We build reusable, scalable tokenized design systems that accelerate frontend product velocity by up to 300%.',
    fullDescBn: 'জটিল ডেটা ও প্রযুক্তিকে আমরা অত্যন্ত সহজ ও দৃষ্টিনন্দন ইউজার ইন্টারফেসে রূপান্তর করি যা গ্রাহকদের সফটওয়্যার ব্যবহারে মুগ্ধ করে।',
    featuresEn: [
      'Tokenized Figma Enterprise Design Systems',
      'WCAG 2.1 AA Accessibility & Contrast Compliance',
      'Interactive Micro-Interactions & Motion Design',
      'Usability Testing & User Journey Optimization',
      'Pixel-Perfect Responsive Component Libraries'
    ],
    featuresBn: [
      'ফিগমা এন্টারপ্রাইজ ডিজাইন সিস্টেম',
      'আন্তর্জাতিক এক্সেসিবিলিটি (WCAG) মান নিয়ন্ত্রণ',
      'ইন্টারেক্টিভ অ্যানিমেশন ও মোশন ডিজাইন',
      'ইউজার জার্নি ও ফ্লো অপ্টিমাইজেশন',
      'সকল ডিভাইসের জন্য রেসপন্সিভ কম্পোনেন্ট লাইব্রেরি'
    ],
    deliverablesEn: [
      'Complete Tokenized Figma Component Library',
      'Interactive Clickable High-Fidelity Prototype',
      'Frontend Component Specification Book'
    ],
    deliverablesBn: [
      'সম্পূর্ণ ফিগমা কম্পোনেন্ট লাইব্রেরি',
      'ইন্টারেক্টিভ ক্লিকেবল প্রোটোটাইপ',
      'ফ্রন্টএন্ড স্পেসিফিকেশন ও স্টাইল গাইড'
    ],
    technologies: ['Figma', 'Storybook', 'TailwindCSS', 'Framer Motion', 'Radix UI'],
    startingPriceEn: '$4,000 / project',
    startingPriceBn: '৪,০০০ ডলার / প্রজেক্ট',
    timelineEn: '3 - 6 Weeks',
    timelineBn: '৩ - ৬ সপ্তাহ'
  }
];

export const portfolioData: PortfolioItem[] = [
  {
    id: 'port-1',
    category: 'fintech',
    titleEn: 'AuraPay: Global Multi-Currency Digital Banking Core',
    titleBn: 'অরাপেমেন্ট: গ্লোবাল মাল্টি-কারেন্সি ডিজিটাল ব্যাংকিং কোর',
    clientEn: 'Aura Financial Group (London, UK)',
    clientBn: 'অরা ফিন্যান্সিয়াল গ্রুপ (লন্ডন, যুক্তরাজ্য)',
    impactEn: 'Processed $1.2B in transactions with 99.999% uptime',
    impactBn: '১.২ বিলিয়ন ডলার লেনদেন সম্পন্ন এবং ৯৯.৯৯৯% আপটাইম',
    summaryEn: 'High-throughput microservices architecture supporting real-time cross-border settlements across 42 currencies.',
    summaryBn: '৪২টি বৈশ্বিক মুদ্রায় রিয়েল-টাইম আন্তর্জাতিক লেনদেনের জন্য উচ্চগতির মাইক্রোসার্ভিস আর্কিটেকচার।',
    challengeEn: 'The client faced frequent database contention and latencies exceeding 4 seconds during peak market volume hours.',
    challengeBn: 'পিক আওয়ারে অতিরিক্ত ট্রাফিকের কারণে লেনদেনে ৪ সেকেন্ডের বেশি বিলম্ব এবং সার্ভার ক্র্যাশের ঝুঁকি তৈরি হতো।',
    solutionEn: 'We designed an event-sourced distributed ledger using Go, Apache Kafka, and CockroachDB across 3 cloud regions.',
    solutionBn: 'আমরা গো (Go), অ্যাপাচি কাফকা এবং ককরোচডিবি ব্যবহার করে ৩টি ক্লাউড রিজিয়নে বিস্তৃত ডিস্ট্রিবিউটেড লেজার তৈরি করি।',
    resultsEn: [
      'Reduced average transaction latency from 4,200ms to 48ms',
      'Scaled to 35,000 transactions per second without data loss',
      'Achieved full PCI-DSS Level 1 security compliance'
    ],
    resultsBn: [
      'লেনদেনের সময় ৪,২০০ মিলি-সেকেন্ড থেকে কমে মাত্র ৪৮ মিলি-সেকেন্ডে নেমে এসেছে',
      'প্রতি সেকেন্ডে ৩৫,০০০ লেনদেন পরিচালনা করার সক্ষমতা অর্জন',
      'আন্তর্জাতিক পিসিআই-ডিএসএস লেভেল ১ সিকিউরিটি স্বীকৃতি'
    ],
    tags: ['FinTech', 'Kafka', 'Go', 'Distributed Systems', 'PCI-DSS'],
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=60',
    year: '2025'
  },
  {
    id: 'port-2',
    category: 'healthcare',
    titleEn: 'CarePulse: AI-Augmented Telehealth & Clinical EHR',
    titleBn: 'কেয়ারপালস: এআই-চালিত টেলিহেলথ ও ক্লিনিক্যাল ইএইচআর',
    clientEn: 'BioHealth Integrated Systems (Boston, USA)',
    clientBn: 'বায়োহেলথ ইন্টিগ্রেটেড সিস্টেমস (বোস্টন, যুক্তরাষ্ট্র)',
    impactEn: 'Reduced diagnostic wait times by 64% for 850k patients',
    impactBn: '৮৫০,০০০ রোগীর ডায়াগনস্টিক অপেক্ষার সময় ৬৪% কমিয়ে আনা হয়েছে',
    summaryEn: 'HIPAA-compliant telemedicine suite featuring automated clinical note summarization and WebRTC encrypted video consults.',
    summaryBn: 'এইচআইপিএএ অনুমোদিত টেলিমেডিসিন সফটওয়্যার যাতে রয়েছে স্বয়ংক্রিয় এআই প্রেসক্রিপশন সামারি এবং এন্ড-টু-এন্ড এনক্রিপ্টেড ভিডিও কনসালটেশন।',
    challengeEn: 'Physicians spent 40% of consultation time manually typing clinical records into antiquated medical software.',
    challengeBn: 'চিকিৎসকদের প্রায় ৪০% সময় সনাতন সফটওয়্যারে প্রেসক্রিপশন টাইপ করতেই ব্যয় হতো।',
    solutionEn: 'Implemented voice-to-text generative AI pipeline that drafts structured HL7/FHIR medical notes in real-time.',
    solutionBn: 'আমরা জেনারেটিভ এআই ভিত্তিক অডিও ট্রান্সক্রিপশন ও এফএইচআইআর মেডিকেল রেকর্ড তৈরি ব্যবস্থা যুক্ত করি।',
    resultsEn: [
      'Saved 18 minutes per patient encounter for 1,200+ doctors',
      'Over 2.4 million successful encrypted telehealth sessions',
      '100% HIPAA and SOC2 Type II compliance audit pass'
    ],
    resultsBn: [
      '১,২০০+ ডাক্তারের প্রতিটি রোগী দেখার সময় গড়ে ১৮ মিনিট সাশ্রয়',
      '২৪ লাখের বেশি সফল ও সুরক্ষিত টেলিমেডিসিন পরামর্শ সম্পন্ন',
      '১০০% এইচআইপিএএ ও এসওসি২ কমপ্লায়েন্স উত্তীর্ণ'
    ],
    tags: ['Healthcare', 'AI/LLM', 'WebRTC', 'HIPAA', 'React'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=60',
    year: '2025'
  },
  {
    id: 'port-3',
    category: 'ecommerce',
    titleEn: 'OmniTrade: Next-Gen Headless Commerce Platform',
    titleBn: 'অমনিট্রেড: নেক্সট-জেনারেশন হেডলেস কমার্স প্ল্যাটফর্ম',
    clientEn: 'Nordic Retail Brands (Stockholm, Sweden)',
    clientBn: 'নর্ডিক রিটেল ব্র্যান্ডস (স্টকহোম, সুইডেন)',
    impactEn: 'Surged Black Friday conversion rates by +42%',
    impactBn: 'ব্ল্যাক ফ্রাইডে শপিং মৌসুমে বিক্রি ও কনভার্সন ৪২% বৃদ্ধি',
    summaryEn: 'Ultra-fast sub-second headless commerce frontend backed by distributed microservices and dynamic edge caching.',
    summaryBn: 'সাব-সেকেন্ড লোডিং স্পিডযুক্ত আধুনিক হেডলেস কমার্স সিস্টেম ও এজ ক্যাশিং।',
    challengeEn: 'Monolithic legacy store crashed during peak promotional traffic spikes resulting in estimated $3M in lost sales.',
    challengeBn: 'পুরোনো সিস্টেম অতিরিক্ত ক্রেতার চাপে সার্ভার ডাউন হয়ে বড় ধরণের ব্যবসায়িক ক্ষতির সম্মুখীন হয়েছিল।',
    solutionEn: 'Rebuilt the frontend using Next.js on edge edge workers with Elasticsearch catalog search and Stripe custom checkout.',
    solutionBn: 'নেক্সটজেএস, এজ কম্পিউটিং এবং ইলাস্টিকসার্চের সমন্বয়ে সম্পূর্ণ আধুনিক হেডলেস সমাধান তৈরি করা হয়।',
    resultsEn: [
      'Page load time reduced from 3.8s to 280ms globally',
      'Zero downtime during peak flash sale with 120,000 concurrent shoppers',
      'Increased mobile conversion rate from 1.8% to 3.4%'
    ],
    resultsBn: [
      'পেজ লোডিং সময় ৩.৮ সেকেন্ড থেকে কমে মাত্র ২৮০ মিলি-সেকেন্ডে রূপান্তর',
      '১,২০,০০০ সমসাময়িক ক্রেতার মাঝেও ০% ডাউনটাইম বজায় রাখা',
      'মোবাইল কনভার্সন রেট ১.৮% থেকে বেড়ে ৩.৪% এ উন্নীত'
    ],
    tags: ['E-Commerce', 'Next.js', 'Elasticsearch', 'Stripe', 'Edge CDN'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
    year: '2024'
  },
  {
    id: 'port-4',
    category: 'saas',
    titleEn: 'CloudGrid: Multi-Tenant Enterprise Data Governance',
    titleBn: 'ক্লাউডগ্রিড: মাল্টি-টেন্যান্ট এন্টারপ্রাইজ ডেটা গভর্নেন্স',
    clientEn: 'Vanguard Analytics Corp (San Francisco, USA)',
    clientBn: 'ভ্যানগার্ড অ্যানালিটিক্স কর্প (সান ফ্রান্সিসকো, যুক্তরাষ্ট্র)',
    impactEn: 'Empowering 400+ enterprise clients with automated compliance',
    impactBn: '৪০০+ আন্তর্জাতিক প্রতিষ্ঠানের ডেটা কমপ্লায়েন্স অটোমেশন',
    summaryEn: 'Enterprise SaaS product for automatic data cataloging, PII masking, and multi-cloud policy enforcement.',
    summaryBn: 'স্বয়ংক্রিয় ডেটা ক্যাটালগিং, ব্যক্তিগত তথ্যের এনক্রিপশন এবং পলিসি এনফোর্সমেন্টের এন্টারপ্রাইজ সাস।',
    challengeEn: 'Strict GDPR, CCPA, and CPRA privacy laws demanded automatic scanning across petabyte-scale data lakes.',
    challengeBn: 'জিডিপিআর ও সিসিপিএ আইনের আওতায় হাজার হাজার টেরাবাইট ডেটা রিয়েল-টাইমে স্ক্যান করা প্রয়োজন ছিল।',
    solutionEn: 'Engineered Apache Spark and Rust scanning agents deployed on customer VPCs with centralized cryptographic control.',
    solutionBn: 'আমরা রাস্ট (Rust) ও অ্যাপাচি স্পার্কের মাধ্যমে অত্যন্ত দ্রুতগতির ডেটা স্ক্যানিং ইঞ্জিন তৈরি করি।',
    resultsEn: [
      'Scans 1 Terabyte of data in under 90 seconds',
      'Automated 94% of manual privacy compliance tasks',
      'Adopted by 4 Fortune 100 enterprise organizations'
    ],
    resultsBn: [
      'প্রতি ৯০ সেকেন্ডে ১ টেরাবাইট ডেটা নিখুঁতভাবে স্ক্যান ও ক্লাসিফাই করে',
      'ম্যানুয়াল কাজের ৯৪% স্বয়ংক্রিয়ভাবে সম্পন্ন হয়',
      'ফরচুন ১০০ তালিকাভুক্ত ৪টি বৈশ্বিক কোম্পানি এটি ব্যবহার করছে'
    ],
    tags: ['Enterprise SaaS', 'Rust', 'Apache Spark', 'Data Security', 'AWS'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60',
    year: '2024'
  }
];

export const teamData: TeamMember[] = [
  {
    id: 'team-1',
    nameEn: 'Alexander Vance',
    nameBn: 'আলেকজান্ডার ভ্যান্স',
    roleEn: 'Chief Executive Officer & Founder',
    roleBn: 'প্রধান নির্বাহী কর্মকর্তা (CEO) ও প্রতিষ্ঠাতা',
    departmentEn: 'Executive Board',
    departmentBn: 'নির্বাহী পর্ষদ',
    bioEn: 'Former Principal Architect at Google Cloud with 16+ years of experience scaling distributed systems and enterprise software organizations.',
    bioBn: 'গুগল ক্লাউডের প্রাক্তন প্রিন্সিপাল আর্কিটেক্ট, এন্টারপ্রাইজ ক্লাউড ও সফটওয়্যার সংস্থায় ১৬+ বছরের সফল অভিজ্ঞতা।',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    experienceEn: '16+ Years',
    experienceBn: '১৬+ বছর',
    skills: ['Enterprise Strategy', 'Distributed Systems', 'Cloud Economics', 'M&A'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com'
  },
  {
    id: 'team-2',
    nameEn: 'Dr. Elena Rostova',
    nameBn: 'ড. এলেনা রোস্তোভা',
    roleEn: 'Chief Technology Officer (CTO)',
    roleBn: 'প্রধান প্রযুক্তি কর্মকর্তা (CTO)',
    departmentEn: 'Engineering',
    departmentBn: 'ইঞ্জিনিয়ারিং',
    bioEn: 'Ph.D. in Computer Science from MIT. Pioneer in zero-trust cybersecurity, distributed consensus protocols, and resilient microservices.',
    bioBn: 'এমআইটি থেকে কম্পিউটার সায়েন্সে পিএইচডি। জিরো-ট্রাস্ট সাইবার নিরাপত্তা ও ডিস্ট্রিবিউটেড সিস্টেম বিশেষজ্ঞ।',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
    experienceEn: '14+ Years',
    experienceBn: '১৪+ বছর',
    skills: ['Kubernetes', 'Cybersecurity', 'Go & Rust', 'System Architecture'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com'
  },
  {
    id: 'team-3',
    nameEn: 'Tariq Al-Mansoor',
    nameBn: 'তারেক আল-মনসুর',
    roleEn: 'VP of AI & Machine Learning',
    roleBn: 'ভিপি অব এআই ও মেশিন লার্নিং',
    departmentEn: 'AI Research',
    departmentBn: 'এআই গবেষণা',
    bioEn: 'Ex-DeepMind research scientist specializing in retrieval-augmented generation (RAG), autonomous agents, and enterprise model safety.',
    bioBn: 'প্রাক্তন ডিপমাইন্ড গবেষক, জেনারেটিভ এআই, আরএজি এবং অটোনোমাস এজেন্ট প্রযুক্তি বিশেষজ্ঞ।',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    experienceEn: '11+ Years',
    experienceBn: '১১+ বছর',
    skills: ['LLM Fine-Tuning', 'PyTorch', 'Vector Databases', 'AI Safety'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com'
  },
  {
    id: 'team-4',
    nameEn: 'Sophia Chen',
    nameBn: 'সোফিয়া চেন',
    roleEn: 'Head of Product Design (UI/UX)',
    roleBn: 'হেড অব প্রোডাক্ট ডিজাইন (UI/UX)',
    departmentEn: 'Product Design',
    departmentBn: 'প্রোডাক্ট ডিজাইন',
    bioEn: 'Award-winning design lead recognized for crafting intuitive, accessible enterprise interfaces that simplify complex data operations.',
    bioBn: 'আন্তর্জাতিক ডিজাইন অ্যাওয়ার্ডপ্রাপ্ত লিড ডিজাইনার, জটিল ব্যবসায়িক সিস্টেমের জন্য সহজ ইউআই তৈরিতে পারদর্শী।',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    experienceEn: '9+ Years',
    experienceBn: '৯+ বছর',
    skills: ['Design Systems', 'Figma', 'User Research', 'Accessibility (WCAG)'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com'
  }
];

export const milestonesData: Milestone[] = [
  {
    year: '2018',
    titleEn: 'Foundation & Seed Infrastructure',
    titleBn: 'যাত্রা শুরু ও প্রাথমিক অবকাঠামো',
    descEn: 'Founded by senior cloud architects with a core focus on resilient AWS & Kubernetes consulting.',
    descBn: 'এডব্লিউএস ও কুবারনেটিস ক্লাউড কনসাল্টিংয়ের মাধ্যমে আমাদের প্রাতিষ্ঠানিক যাত্রা শুরু হয়।'
  },
  {
    year: '2020',
    titleEn: 'Global Expansion to London & Singapore',
    titleBn: 'লন্ডন ও সিঙ্গাপুরে বৈশ্বিক কার্যক্রম বিস্তার',
    descEn: 'Expanded engineering hubs internationally, achieving ISO 27001 and SOC2 Type II certifications.',
    descBn: 'আন্তর্জাতিক হাব স্থাপন এবং আইএসও ২৭০০১ ও এসওসি২ কমপ্লায়েন্স সার্টিফিকেশন অর্জন।'
  },
  {
    year: '2023',
    titleEn: 'Launch of Enterprise AI Practice',
    titleBn: 'এন্টারপ্রাইজ এআই ও আরএজি সলিউশন উদ্বোধন',
    descEn: 'Built specialized practice delivering private RAG architectures and custom autonomous LLM agents.',
    descBn: 'কর্পোরেট ক্লায়েন্টদের জন্য প্রাইভেট আরএজি ও কাস্টম এআই মডেল চালুকরণ।'
  },
  {
    year: '2026',
    titleEn: '250+ Successful Enterprise Deployments',
    titleBn: '২৫০+ সফল এন্টারপ্রাইজ ডিপ্লয়মেন্ট সম্পন্ন',
    descEn: 'Recognized as a leading Tier-1 digital transformation partner across North America and Europe.',
    descBn: 'উত্তর আমেরিকা ও ইউরোপের অন্যতম শীর্ষস্থানীয় ডিজিটাল ট্রান্সফর্মেশন পার্টনার হিসেবে স্বীকৃতি।'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    quoteEn: 'MRIS Technologies Co LIMITED re-engineered our core financial clearing engine in under 4 months. Their architectural discipline and zero-downtime execution surpassed every expectation.',
    quoteBn: 'এমআরআইএস টেকনোলজিস কো লিমিটেড মাত্র ৪ মাসের মধ্যে আমাদের ফিন্যান্সিয়াল ইঞ্জিন নতুনভাবে তৈরি করেছে। তাদের কাজের মান ও সময়নিষ্ঠতা সত্যিই প্রশংসনীয়।',
    authorEn: 'Marcus Sterling',
    authorBn: 'মার্কাস স্টার্লিং',
    roleEn: 'Chief Information Officer (CIO)',
    roleBn: 'প্রধান তথ্য কর্মকর্তা (CIO)',
    company: 'Aura Financial Group (UK)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    rating: 5,
    projectEn: 'AuraPay Core Banking',
    projectBn: 'অরাপেমেন্ট ব্যাংকিং কোর'
  },
  {
    id: 'test-2',
    quoteEn: 'The automated HIPAA compliance and telemedicine platform built by MRIS Technologies Co LIMITED allowed us to expand to 14 new states without a single security defect.',
    quoteBn: 'এমআরআইএস টেকনোলজিস কো লিমিটেডের তৈরি এইচআইপিএএ সিকিউরিটি ও টেলিমেডিসিন প্ল্যাটফর্মের কারণে আমরা নতুন ১৪টি অঙ্গরাজ্যে কোনো নিরাপত্তা ত্রুটি ছাড়াই দ্রুত সেবা সম্প্রসারণ করতে পেরেছি।',
    authorEn: 'Dr. Rachel Zimmerman',
    authorBn: 'ড. র‍্যাচেল জিমারম্যান',
    roleEn: 'Chief Medical Officer',
    roleBn: 'প্রধান চিকিৎসা কর্মকর্তা',
    company: 'BioHealth Integrated Systems',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    rating: 5,
    projectEn: 'CarePulse Telehealth',
    projectBn: 'কেয়ারপালস টেলিহেলথ'
  },
  {
    id: 'test-3',
    quoteEn: 'Our Black Friday sales hit all-time records with zero latency spikes. MRIS Technologies Co LIMITED’s edge commerce architecture delivered instant 42% revenue gains.',
    quoteBn: 'আমাদের ব্ল্যাক ফ্রাইডে বিক্রি ইতিহাসের সর্বোচ্চ স্থানে পৌঁছেছে এবং একটি সেকেন্ডের জন্যও সাইট ডাউন হয়নি। তাৎক্ষণিক ৪২% বিক্রয় বৃদ্ধি পেয়েছে।',
    authorEn: 'Henrik Lindqvist',
    authorBn: 'হেনরিক লিন্ডকভিস্ট',
    roleEn: 'VP of Digital Commerce',
    roleBn: 'ভিপি অব ডিজিটাল কমার্স',
    company: 'Nordic Retail Brands',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80',
    rating: 5,
    projectEn: 'OmniTrade Headless Store',
    projectBn: 'অমনিট্রেড হেডলেস স্টোর'
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'plan-starter',
    nameEn: 'Growth Sprint',
    nameBn: 'গ্রোথ স্প্রিন্ট',
    taglineEn: 'For seed & growth-stage companies launching new digital products.',
    taglineBn: 'নতুন ডিজিটাল প্রোডাক্ট দ্রুত বাজারে লঞ্চ করতে আগ্রহী স্টার্টআপদের জন্য।',
    priceEn: '$4,500',
    priceBn: '$৪,৫০০',
    periodEn: '/ milestone',
    periodBn: '/ মাইলফলক',
    featuresEn: [
      'Dedicated 2-Engineer Scrum Team',
      'Modern Full-Stack Web or Mobile App',
      'Standard Cloud Deployment (AWS / GCP)',
      'Automated Unit & Integration Tests',
      '30-Day Post-Launch Warranty Support'
    ],
    featuresBn: [
      '২ জন সিনিয়র ইঞ্জিনিয়ারের ডেডিকেটেড স্ক্রাম টিম',
      'আধুনিক ফুল-স্ট্যাক ওয়েব বা মোবাইল অ্যাপ্লিকেশন',
      'স্ট্যান্ডার্ড ক্লাউড ডিপ্লয়মেন্ট (AWS / GCP)',
      'স্বয়ংক্রিয় ইউনিট ও ইন্টিগ্রেশন টেস্টিং',
      'লঞ্চ পরবর্তী ৩০ দিনের ফ্রি সাপোর্ট ও ওয়ারেন্টি'
    ],
    buttonTextEn: 'Start Growth Sprint',
    buttonTextBn: 'গ্রোথ স্প্রিন্ট শুরু করুন'
  },
  {
    id: 'plan-pro',
    nameEn: 'Enterprise Transformation',
    nameBn: 'এন্টারপ্রাইজ ট্রান্সফর্মেশন',
    taglineEn: 'Our flagship full-lifecycle engineering for mid to large corporations.',
    taglineBn: 'মাঝারি ও বৃহৎ কর্পোরেশনের জন্য আমাদের ফ্ল্যাগশিপ সম্পূর্ণ সফটওয়্যার সমাধান।',
    priceEn: '$9,800',
    priceBn: '$৯,৮০০',
    periodEn: '/ month',
    periodBn: '/ মাস',
    popular: true,
    featuresEn: [
      'Full Cross-Functional Squad (Lead, Devs, QA, UI/UX)',
      'Enterprise Microservices & High-Throughput APIs',
      'Kubernetes Multi-Region High-Availability SLA',
      'SOC2 / HIPAA Compliance Baseline & Zero-Trust IAM',
      '24/7 Priority Support & 15-Minute Incident SLA'
    ],
    featuresBn: [
      'পূর্ণ টিম (টেক লিড, ডেভেলপার্স, কিউএ, ইউআই/ইউএক্স ডিজাইনার)',
      'এন্টারপ্রাইজ মাইক্রোসার্ভিসেস ও উচ্চগতির এপিআই',
      'কুবারনেটিস মাল্টি-রিজিয়ন হাই-অ্যাভেইলেবিলিটি এসএলএ',
      'এসওসি২ ও এইচআইপিএএ সিকিউরিটি কমপ্লায়েন্স',
      'সার্বক্ষণিক ২৪/৭ প্রায়োরিটি সাপোর্ট ও ১৫ মিনিট রেসপন্স এসএলএ'
    ],
    buttonTextEn: 'Schedule Architecture Discovery',
    buttonTextBn: 'আর্কিটেকচার কনসালটেশন বুক করুন'
  },
  {
    id: 'plan-custom',
    nameEn: 'Dedicated Cloud & AI Retainer',
    nameBn: 'ডেডিকেটেড ক্লাউড ও এআই রিটেইনার',
    taglineEn: 'Customized long-term technical partnership and continuous R&D.',
    taglineBn: 'দীর্ঘমেয়াদী প্রাতিষ্ঠানিক অংশীদারিত্ব ও টেকনিক্যাল আরএন্ডডি পরিচালনা।',
    priceEn: 'Custom Scope',
    priceBn: 'কাস্টম বাজেট',
    periodEn: '/ custom SOW',
    periodBn: '/ চুক্তি অনুযায়ী',
    featuresEn: [
      'Private Generative AI / RAG Model Orchestration',
      'Custom Infrastructure as Code & Multi-Cloud Fleet',
      'Dedicated Solution Architect & Engineering Director',
      'Custom SLA Contracts & Escrow Source Licensing',
      'Quarterly Executive Roadmap & Strategy Reviews'
    ],
    featuresBn: [
      'প্রাইভেট জেনারেটিভ এআই ও কাস্টম আরএজি মডেল ব্যবস্থা',
      'কাস্টম ইনফ্রাস্ট্রাকচার অ্যাজ কোড ও মাল্টি-ক্লাউড ফ্লিট',
      'ডেডিকেটেড সলিউশন আর্কিটেক্ট ও ইঞ্জিনিয়ারিং ডিরেক্টর',
      'কাস্টম এসএলএ চুক্তি ও কমার্শিয়াল সোর্স কোড এসক্রো',
      'ত্রৈমাসিক এক্সিকিউটিভ রোডম্যাপ ও টেক স্ট্র্যাটেজি রিভিউ'
    ],
    buttonTextEn: 'Request Custom SOW',
    buttonTextBn: 'কাস্টম কোটেশন চান'
  }
];

export const jobOpeningsData: JobOpening[] = [
  {
    id: 'job-1',
    titleEn: 'Lead Cloud Infrastructure Architect (Kubernetes/AWS)',
    titleBn: 'লিড ক্লাউড ইনফ্রাস্ট্রাকচার আর্কিটেক্ট (কুবারনেটিস/এডব্লিউএস)',
    departmentEn: 'DevOps & Cloud',
    departmentBn: 'ডেভঅপস ও ক্লাউড',
    locationEn: 'Remote (Worldwide) / New York HQ',
    locationBn: 'রিমোট (বিশ্বব্যাপী) / নিউইয়র্ক হেডকোয়ার্টার',
    typeEn: 'Full-Time',
    typeBn: 'ফুল-টাইম',
    experienceEn: '6+ Years',
    experienceBn: '৬+ বছর',
    salaryEn: '$160,000 - $210,000 / yr + Equity',
    salaryBn: '$১৬০,০০০ - $২১০,০০০ / বছর + ইকুইটি',
    descriptionEn: 'Lead the architecture and implementation of multi-tenant cloud platforms, infrastructure as code, and zero-downtime CI/CD pipelines.',
    descriptionBn: 'মাল্টি-টেন্যান্ট ক্লাউড প্ল্যাটফর্ম, টেরাফর্ম অটোমেশন এবং হাই-অ্যাভেইলেবিলিটি ক্লাস্টার পরিচালনার নেতৃত্ব দিন।',
    requirementsEn: [
      'Deep mastery of Kubernetes, Terraform, and AWS/GCP architectures',
      'Hands-on experience with service meshes (Istio/Linkerd) and GitOps (ArgoCD)',
      'Proven background maintaining 99.99% uptime production systems'
    ],
    requirementsBn: [
      'কুবারনেটিস, টেরাফর্ম এবং এডব্লিউএস/জিসিপি ক্লাউড আর্কিটেকচারে গভীর দক্ষতা',
      'সার্ভিস মেশ (Istio) এবং গিটঅপস (ArgoCD) পরিচালনায় অভিজ্ঞতা',
      '৯৯.৯৯% আপটাইম প্রোডাকশন সিস্টেম বজায় রাখার পূর্ব অভিজ্ঞতা'
    ],
    benefitsEn: [
      '100% Remote Flexibility with Home Office Stipend',
      'Premium Comprehensive Health, Dental & Vision Insurance',
      'Unlimited Paid Time Off (PTO) & Annual Learning Budget'
    ],
    benefitsBn: [
      'সম্পূর্ণ রিমোট কাজের স্বাধীনতা ও হোম অফিস সেটআপ ভাতা',
      'সম্পূর্ণ স্বাস্থ্য, ডেন্টাল ও লাইফ ইন্স্যুরেন্স সুবিধা',
      'আনলিমিটেড পেইড ছুটি ও বার্ষিক প্রফেশনাল লার্নিং বাজেট'
    ]
  },
  {
    id: 'job-2',
    titleEn: 'Senior AI & LLM Systems Engineer',
    titleBn: 'সিনিয়র এআই ও এলএলএম সিস্টেমস ইঞ্জিনিয়ার',
    departmentEn: 'Artificial Intelligence',
    departmentBn: 'কৃত্রিম বুদ্ধিমত্তা',
    locationEn: 'Remote / London Hub',
    locationBn: 'রিমোট / লন্ডন হাব',
    typeEn: 'Full-Time',
    typeBn: 'ফুল-টাইম',
    experienceEn: '4+ Years',
    experienceBn: '৪+ বছর',
    salaryEn: '$150,000 - $190,000 / yr',
    salaryBn: '$১৫০,০০০ - $১৯০,০০০ / বছর',
    descriptionEn: 'Build production-grade private RAG systems, model evaluation pipelines, and autonomous agents for enterprise workflows.',
    descriptionBn: 'এন্টারপ্রাইজ ক্লায়েন্টদের জন্য প্রোডাকশন-গ্রেড প্রাইভেট আরএজি সিস্টেম এবং এআই এজেন্ট নির্মাণ করুন।',
    requirementsEn: [
      'Proficiency with Python, LangChain, LlamaIndex, and Vector DBs',
      'Experience deploying Gemini and open-source models with vLLM/Ollama',
      'Strong understanding of prompt optimization and security guardrails'
    ],
    requirementsBn: [
      'পাইথন, ল্যাংচেইন, লামা-ইনডেক্স ও ভেক্টর ডেটাবেসে পারদর্শিতা',
      'জেমিনি এবং ওপেন-সোর্স এআই মডেল প্রোডাকশনে চালানোর অভিজ্ঞতা',
      'এআই মডেল সিকিউরিটি ও গার্ডরেইল সম্পর্কে স্পষ্ট ধারণা'
    ],
    benefitsEn: [
      'High-performance MacBook Pro M3 Max provided',
      'Quarterly Performance Bonuses & Profit Sharing',
      'Global Annual Company Retreat'
    ],
    benefitsBn: [
      'সর্বাধুনিক ম্যাকবুক প্রো এম৩ ম্যাক্স ল্যাপটপ প্রদান',
      'ত্রৈমাসিক পারফরম্যান্স বোনাস ও প্রফিট শেয়ারিং',
      'বার্ষিক আন্তর্জাতিক কোম্পানি রিট্রিট'
    ]
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: 'blog-1',
    titleEn: 'Architecting Zero-Trust Cloud Networks for Financial Services',
    titleBn: 'আর্থিক সেবার জন্য জিরো-ট্রাস্ট ক্লাউড নেটওয়ার্ক আর্কিটেকচার',
    excerptEn: 'How to implement identity-based microsegmentation and automated certificate rotation in Kubernetes.',
    excerptBn: 'কুবারনেটিসে কীভাবে পরিচয়-ভিত্তিক মাইক্রোসেগমেন্টেশন এবং স্বয়ংক্রিয় সার্টিফিকেট রোটেশন বাস্তবায়ন করবেন।',
    contentEn: [
      'Traditional perimeter-based network security is no longer sufficient for modern multi-cloud enterprise deployments.',
      'In a zero-trust model, every network packet, API invocation, and microservice call must be authenticated and cryptographically verified regardless of physical network boundaries.',
      'By combining Mutual TLS (mTLS) via Envoy sidecars, SPIFFE/SPIRE workload identities, and continuous behavioral telemetry, organizations eliminate implicit trust while improving latency.',
      'We outline a 5-stage migration blueprint to transition legacy monolithic networks to full zero-trust compliance without downtime.'
    ],
    contentBn: [
      'সনাতন পেরিমিটার-ভিত্তিক সিকিউরিটি বর্তমানের মাল্টি-ক্লাউড আর্কিটেকচারের জন্য আর পর্যাপ্ত নয়।',
      'জিরো-ট্রাস্ট মডেলে প্রতিটি এপিআই কল, নেটওয়ার্ক প্যাকেট এবং মাইক্রোসার্ভিসকে সর্বদা ক্রিপ্টোগ্রাফিকভাবে যাচাই করা বাধ্যতামূলক।',
      'এনভয় সাইডকারের মাধ্যমে মিউচুয়াল টিএলএস (mTLS) এবং স্পিফি/স্পায়ার ওয়ার্কলোড আইডেন্টিটি যুক্ত করে নিরাপদ সংযোগ বজায় রাখা যায়।',
      'জিরো ডাউনটাইমে লিগ্যাসি নেটওয়ার্ক থেকে সম্পূর্ণ জিরো-ট্রাস্টে রূপান্তরের জন্য ৫-ধাপের একটি প্রমাণিত ব্লুপ্রিন্ট আমরা উপস্থাপন করেছি।'
    ],
    authorEn: 'Dr. Elena Rostova',
    authorBn: 'ড. এলেনা রোস্তোভা',
    authorRoleEn: 'Chief Technology Officer',
    authorRoleBn: 'প্রধান প্রযুক্তি কর্মকর্তা',
    dateEn: 'August 24, 2026',
    dateBn: '২৪ আগস্ট, ২০২৬',
    readTimeEn: '6 min read',
    readTimeBn: '৬ মিনিট পাঠ',
    categoryEn: 'Cybersecurity & Cloud',
    categoryBn: 'সাইবার সিকিউরিটি ও ক্লাউড',
    tags: ['Zero-Trust', 'Kubernetes', 'mTLS', 'Security']
  },
  {
    id: 'blog-2',
    titleEn: 'Eliminating Hallucinations in Enterprise RAG Knowledge Engines',
    titleBn: 'এন্টারপ্রাইজ আরএজি নলেজ ইঞ্জিনে তথ্যের নির্ভুলতা নিশ্চিতকরণ',
    excerptEn: 'Techniques for hybrid dense-sparse retrieval, reranking algorithms, and citation verification.',
    excerptBn: 'হাইব্রিড রিট্রিভাল, রির‍্যাঙ্কিং অ্যালগরিদম এবং রেফারেন্স ভেরিফিকেশনের আধুনিক কৌশল।',
    contentEn: [
      'Enterprise users demand absolute factual accuracy from AI agents when querying legal, medical, or financial documents.',
      'Relying solely on vector cosine similarity often retrieves contextually relevant but factually incomplete text chunks.',
      'By implementing hybrid BM25 + dense vector search combined with Cohere/BGE cross-encoder rerankers, recall precision improves by over 38%.',
      'Furthermore, injecting strict self-consistency citation checkers guarantees that every statement returned maps directly to a verified source document.'
    ],
    contentBn: [
      'মেডিকেল, লিগ্যাল বা ফিন্যান্সিয়াল ডকুমেন্টে এআই ব্যবহারের ক্ষেত্রে তথ্যের শতভাগ নির্ভুলতা অত্যন্ত জরুরি।',
      'শুধুমাত্র ভেক্টর সিমিলারিটির ওপর নির্ভর করলে অনেক সময় প্রাসঙ্গিক কিন্তু অসম্পূর্ণ তথ্য চলে আসে।',
      'বিএম২৫ ও ডেন্স ভেক্টর সার্চের সমন্বয়ে তৈরি হাইব্রিড সার্চ এবং ক্রস-এনকোডার রির‍্যাঙ্কিং ব্যবহার করলে নির্ভুলতা ৩৮% বৃদ্ধি পায়।',
      'পাশাপাশি রেফারেন্স ভেরিফিকেশন যুক্ত করলে প্রতিটি উত্তরের সাথে মূল নথির সঠিক সূত্র নিশ্চিত করা সম্ভব হয়।'
    ],
    authorEn: 'Tariq Al-Mansoor',
    authorBn: 'তারেক আল-মনসুর',
    authorRoleEn: 'VP of AI & Machine Learning',
    authorRoleBn: 'ভিপি অব এআই ও মেশিন লার্নিং',
    dateEn: 'August 18, 2026',
    dateBn: '১৮ আগস্ট, ২০২৬',
    readTimeEn: '8 min read',
    readTimeBn: '৮ মিনিট পাঠ',
    categoryEn: 'Artificial Intelligence',
    categoryBn: 'কৃত্রিম বুদ্ধিমত্তা',
    tags: ['AI', 'RAG', 'Vector Search', 'LLM']
  }
];

// Retain the Help Articles, FAQs, Tutorials and Initial Tickets from previous implementation
export { helpArticles, faqItems, tutorialsData, initialTickets } from './supportData';
