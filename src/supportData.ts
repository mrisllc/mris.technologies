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
    id: 'art-apk',
    category: 'deployment',
    titleEn: 'How to Download and Install app-debug.apk Directly from Root Directory',
    titleBn: 'কীভাবে রুট ডিরেক্টরি থেকে সরাসরি app-debug.apk ডাউনলোড ও ইনস্টল করবেন',
    summaryEn: 'Complete guide on downloading the debug APK located at the project root directory and sideloading it onto Android devices.',
    summaryBn: 'প্রজেক্টের রুট ডিরেক্টরিতে থাকা ডিবাগ এপিকে ডাউনলোড ও অ্যান্ড্রয়েড ডিভাইসে ইনস্টল করার বিস্তারিত নির্দেশিকা।',
    contentEn: [
      'The file app-debug.apk is persistently stored and maintained at the project root directory (/app-debug.apk).',
      'Click the "Download app-debug.apk" button anywhere in the platform to directly trigger the browser binary download.',
      'On your Android device, enable "Install from Unknown Sources" under Settings > Security.',
      'Open the downloaded app-debug.apk file and complete the installation wizard.'
    ],
    contentBn: [
      'app-debug.apk ফাইলটি প্রজেক্টের রুট ডিরেক্টরিতে (/app-debug.apk) সরাসরি সংরক্ষিত রয়েছে।',
      'ওয়েবসাইটের "Download app-debug.apk" বাটনে ক্লিক করে ফাইলটি সরাসরি ডাউনলোড করুন।',
      'আপনার অ্যান্ড্রয়েড ফোনের Settings > Security অপশনে গিয়ে "Install from Unknown Sources" চালু করুন।',
      'ডাউনলোডকৃত app-debug.apk ফাইলে ক্লিক করে ইনস্টলেশন সম্পন্ন করুন।'
    ],
    readTime: '3 min',
    updatedAt: '2026-08-26',
    tags: ['APK', 'Android', 'Download', 'Root Directory']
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
    questionEn: 'Where can I find and download the synchronized Android APK build?',
    questionBn: 'সিঙ্ককৃত অ্যান্ড্রয়েড এপিকে ফাইলটি কোথায় পাব এবং কীভাবে ডাউনলোড করব?',
    answerEn: 'The file app-debug.apk is located directly at the workspace root directory (/app-debug.apk) and can be downloaded from the header, footer, or the Help & Support Hub.',
    answerBn: 'app-debug.apk ফাইলটি সরাসরি রুট ডিরেক্টরিতে (/app-debug.apk) সংরক্ষিত রয়েছে এবং হেডার, ফুটার বা সাপোর্ট হাব থেকে এক ক্লিকে ডাউনলোড করা যাবে।',
    helpfulCount: 92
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
      { title: 'Step 1: Configure Terraform', desc: 'Initialize VPC subnets and IAM roles with zero-trust policies.' },
      { title: 'Step 2: Provision Kubernetes', desc: 'Deploy EKS/GKE with ArgoCD GitOps pipeline.' },
      { title: 'Step 3: Enable Observability', desc: 'Attach Prometheus metrics and Grafana alert dashboards.' }
    ],
    stepsBn: [
      { title: 'ধাপ ১: টেরাফর্ম কনফিগারেশন', desc: 'জিরো-ট্রাস্ট পলিসিসহ ভিপিসি ও আইএএম রোল তৈরি করুন।' },
      { title: 'ধাপ ২: কুবারনেটিস ক্লাস্টার সেটআপ', desc: 'আর্গো-সিডি গিটঅপস পাইপলাইনের সাথে ইকেএস/জিকেএস ডিপ্লয় করুন।' },
      { title: 'ধাপ ৩: মনিটরিং সক্রিয়করণ', desc: 'প্রমিথিউস মেট্রিক্স ও গ্রাফানা ড্যাশবোর্ড সংযুক্ত করুন।' }
    ],
    category: 'cloud'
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
