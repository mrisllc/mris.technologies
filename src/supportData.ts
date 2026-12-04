export interface HelpArticle {
  id: string;
  category: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  contentEn: string[];
  contentBn: string[];
  readTime: string;
  updatedAt: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  category: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
  helpfulCount: number;
}

export interface Tutorial {
  id: string;
  titleEn: string;
  titleBn: string;
  durationEn: string;
  durationBn: string;
  levelEn: string;
  levelBn: string;
  descriptionEn: string;
  descriptionBn: string;
  stepsEn: { title: string; desc: string }[];
  stepsBn: { title: string; desc: string }[];
  category: string;
}

export interface ProblemTicket {
  id: string;
  subject: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  description: string;
  email: string;
  status: 'open' | 'investigating' | 'resolved';
  createdAt: string;
}

export const helpArticles: HelpArticle[] = [
  {
    id: 'art-pwa',
    category: 'deployment',
    titleEn: 'How to Install MRIS Technologies as a Standalone Desktop & Mobile App (PWA)',
    titleBn: 'কীভাবে এমআরআইএস টেকনোলজিস ওয়েবসাইটটি ডেস্কটপ ও মোবাইলে অ্যাপ হিসেবে ইনস্টল করবেন',
    summaryEn: 'Complete guide on installing the Progressive Web App directly from your browser address bar or navigation menu with offline caching.',
    summaryBn: 'ব্রাউজারের অ্যাড্রেস বার বা নেভিগেশন মেনু থেকে অফলাইন সাপোর্টসহ সরাসরি প্রগ্রেসিভ ওয়েব অ্যাপ ইনস্টল করার নির্দেশিকা।',
    contentEn: [
      'MRIS Technologies Co LIMITED follows W3C Progressive Web App (PWA) standards with a verified Web App Manifest and Service Worker.',
      'On Desktop (Chrome or Edge), click the "Install App" button in the top navigation bar or the install icon inside the browser address bar.',
      'On Android (Chrome), tap "Install App" in the prompt or open browser menu > "Install app" to add it directly to your home screen.',
      'On iPhone or iPad (Safari), tap the Share button in the Safari toolbar and select "Add to Home Screen".'
    ],
    contentBn: [
      'এমআরআইএস টেকনোলজিস কো লিমিটেড আন্তর্জাতিক W3C প্রগ্রেসিভ ওয়েব অ্যাপ (PWA) স্ট্যান্ডার্ড, ম্যানিফেস্ট এবং সার্ভিস ওয়ার্কার অনুসরণ করে তৈরি।',
      'ডেস্কটপ ব্রাউজারে (Chrome বা Edge) উপরের মেনু বারের "অ্যাপ ইনস্টল করুন" বাটনে বা অ্যাড্রেস বারের ইনস্টল আইকনে ক্লিক করুন।',
      'অ্যান্ড্রয়েড ফোনে প্রম্পট থেকে "অ্যাপ ইনস্টল করুন" চাপুন অথবা ব্রাউজার মেনু থেকে "Install app" নির্বাচন করুন।',
      'আইফোন বা আইপ্যাডে (Safari) নিচের Share বাটনে ট্যাপ করে "Add to Home Screen" নির্বাচন করুন।'
    ],
    readTime: '2 min',
    updatedAt: '2026-12-04',
    tags: ['PWA', 'Installable App', 'Offline', 'Cross-Platform']
  }
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    questionEn: 'How do I request a custom enterprise quote or proposal?',
    questionBn: 'আমি কীভাবে একটি কাস্টম এন্টারপ্রাইজ প্রপোজাল বা কোটেশন পেতে পারি?',
    answerEn: 'You can use our interactive Project Cost Estimator on the Pricing page or fill out the Consultation Request form on our Contact Us page. Our solution architects will prepare a comprehensive proposal within 24 business hours.',
    answerBn: 'আপনি প্রাইসিং পেজে থাকা আমাদের ইন্টারেক্টিভ প্রজেক্ট ক্যালকুলেটর ব্যবহার করতে পারেন অথবা যোগাযোগ পেজের ফর্ম পূরণ করতে পারেন। আমাদের টিম ২৪ ঘণ্টার মধ্যে বিস্তারিত প্রপোজাল পাঠাবে।',
    helpfulCount: 48
  },
  {
    id: 'faq-2',
    category: 'technical',
    questionEn: 'How can I install this website as an app on Windows, macOS, Android, or iOS?',
    questionBn: 'আমি কীভাবে এই ওয়েবসাইটটি উইন্ডোজ, ম্যাক, অ্যান্ড্রয়েড বা আইওএস ডিভাইসে অ্যাপ হিসেবে ইনস্টল করব?',
    answerEn: 'Click the "Install App" button in the top navigation bar or browser address bar to install MRIS Technologies as a standalone app with offline caching. On iOS Safari, use Share > Add to Home Screen.',
    answerBn: 'উপরের নেভিগেশন বার বা ব্রাউজারের অ্যাড্রেস বারে থাকা "অ্যাপ ইনস্টল করুন" বাটনে ক্লিক করে সরাসরি অ্যাপ হিসেবে ইনস্টল করতে পারবেন। আইওএস সাফারিতে Share > Add to Home Screen ব্যবহার করুন।',
    helpfulCount: 92
  },
  {
    id: 'faq-3',
    category: 'security',
    questionEn: 'What security certifications and uptime SLAs do you guarantee?',
    questionBn: 'আপনারা কোন কোন সিকিউরিটি সার্টিফিকেশন ও আপটাইম এসএলএ নিশ্চিত করেন?',
    answerEn: 'All enterprise engagements follow ISO 27001, SOC 2 Type II, GDPR, and HIPAA-ready engineering controls with zero-trust IAM, encrypted audit trails, and a contractual 99.99% multi-region availability SLA.',
    answerBn: 'আমাদের প্রতিটি এন্টারপ্রাইজ প্রজেক্টে ISO 27001, SOC 2 Type II, GDPR ও HIPAA-সম্মত সিকিউরিটি, জিরো-ট্রাস্ট অ্যাক্সেস কন্ট্রোল এবং ৯৯.৯৯% মাল্টি-রিজিয়ন আপটাইম এসএলএ নিশ্চিত করা হয়।',
    helpfulCount: 64
  },
  {
    id: 'faq-5',
    category: 'general',
    questionEn: 'How quickly can a dedicated engineering squad start onboarding?',
    questionBn: 'একটি ডেডিকেটেড ইঞ্জিনিয়ারিং টিম কত দ্রুত প্রজেক্ট অনবোর্ডিং শুরু করতে পারে?',
    answerEn: 'Following the 30-minute Architecture Discovery session and SOW approval, our dedicated product squad completes repository provisioning, CI/CD setup, and kickoff sprint planning within 5 business days.',
    answerBn: '৩০ মিনিটের আর্কিটেকচার ডিসকভারি সেশন ও চুক্তি অনুমোদনের পর মাত্র ৫ কর্মদিবসের মধ্যে আমাদের ডেডিকেটেড টিম রিপোজিটরি, সিআই/সিডি সেটআপ এবং প্রথম স্প্রিন্টের কাজ শুরু করে দেয়।',
    helpfulCount: 39
  }
];

export const tutorialsData: Tutorial[] = [
  {
    id: 'tut-1',
    titleEn: 'Enterprise Cloud Deployment & CI/CD Setup Guide',
    titleBn: 'এন্টারপ্রাইজ ক্লাউড ডিপ্লয়মেন্ট ও সিআই/সিডি গাইড',
    durationEn: '15 mins',
    durationBn: '১৫ মিনিট',
    levelEn: 'Advanced',
    levelBn: 'অ্যাডভান্সড',
    descriptionEn: 'Step-by-step tutorial on architecting multi-region Kubernetes clusters with automated GitOps delivery.',
    descriptionBn: 'মাল্টি-রিজিয়ন কুবারনেটিস ক্লাস্টার এবং স্বয়ংক্রিয় গিটঅপস সেটআপের পূর্ণাঙ্গ টিউটোরিয়াল।',
    stepsEn: [
      { title: 'Configure Terraform Infrastructure', desc: 'Initialize VPC subnets, private routing tables, and IAM roles with zero-trust policies.' },
      { title: 'Provision Managed Kubernetes', desc: 'Deploy multi-AZ EKS or GKE clusters integrated with an ArgoCD GitOps delivery pipeline.' },
      { title: 'Enable Full-Stack Observability', desc: 'Attach Prometheus metrics, distributed tracing, and Grafana incident alert dashboards.' }
    ],
    stepsBn: [
      { title: 'টেরাফর্ম ইনফ্রাস্ট্রাকচার কনফিগারেশন', desc: 'জিরো-ট্রাস্ট পলিসিসহ ভিপিসি সাবনেট ও আইএএম রোল তৈরি করুন।' },
      { title: 'ম্যানেজড কুবারনেটিস ক্লাস্টার সেটআপ', desc: 'আর্গো-সিডি গিটঅপস পাইপলাইনের সাথে মাল্টি-জোন ইকেএস বা জিকেএস ডিপ্লয় করুন।' },
      { title: 'ফুল-স্ট্যাক মনিটরিং সক্রিয়করণ', desc: 'প্রমিথিউস মেট্রিক্স, ডিস্ট্রিবিউটেড ট্রেসিং ও গ্রাফানা অ্যালার্ট ড্যাশবোর্ড সংযুক্ত করুন।' }
    ],
    category: 'cloud'
  },
  {
    id: 'tut-2',
    titleEn: 'Deploying a Private Enterprise RAG Knowledge Pipeline',
    titleBn: 'প্রাইভেট এন্টারপ্রাইজ আরএজি নলেজ পাইপলাইন ডিপ্লয়মেন্ট গাইড',
    durationEn: '20 mins',
    durationBn: '২০ মিনিট',
    levelEn: 'Intermediate',
    levelBn: 'ইন্টারমিডিয়েট',
    descriptionEn: 'Blueprint for indexing internal enterprise documents with hybrid vector search and source-verified citations.',
    descriptionBn: 'হাইব্রিড ভেক্টর সার্চ ও সোর্স-ভেরিফায়েড রেফারেন্সসহ প্রতিষ্ঠানের অভ্যন্তরীণ নথি ইনডেক্স করার গাইডলাইন।',
    stepsEn: [
      { title: 'Sanitize & Chunk Corporate Documents', desc: 'Run automated PII masking and semantic chunking over PDF, Markdown, and ERP exports.' },
      { title: 'Index Hybrid Sparse-Dense Vectors', desc: 'Combine BM25 lexical scoring with dense embeddings inside an isolated VPC vector store.' },
      { title: 'Enforce Citation Guardrails', desc: 'Validate every synthesized answer against retrieved source passages before returning output.' }
    ],
    stepsBn: [
      { title: 'নথি স্যানিটাইজ ও সেমান্টিক চাংকিং', desc: 'পিডিএফ ও ইআরপি ডেটা থেকে স্বয়ংক্রিয়ভাবে ব্যক্তিগত তথ্য সুরক্ষিত করে সেমান্টিক খণ্ডে বিভক্ত করুন।' },
      { title: 'হাইব্রিড ভেক্টর ইনডেক্সিং', desc: 'আইসোলেটেড ভিপিসি ভেক্টর ডেটাবেসে বিএম২৫ ও ডেন্স এমবেডিং সমন্বয় করুন।' },
      { title: 'রেফারেন্স গার্ডরেইল যুক্তকরণ', desc: 'উত্তর প্রদানের আগে মূল উৎসের সাথে তথ্যের নির্ভুলতা স্বয়ংক্রিয়ভাবে যাচাই করুন।' }
    ],
    category: 'ai-systems'
  }
];

export const initialTickets: ProblemTicket[] = [
  {
    id: 'TICK-1001',
    subject: 'Request for high-throughput Kafka cluster integration documentation',
    category: 'Architecture Consulting',
    priority: 'medium',
    description: 'Need architectural guidance on multi-region partition rebalancing under peak load.',
    email: 'client.eng@enterprise.org',
    status: 'investigating',
    createdAt: '2026-08-25 14:20'
  }
];
