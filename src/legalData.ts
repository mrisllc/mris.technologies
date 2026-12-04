export type LegalDocKey = 'privacy' | 'terms' | 'security' | 'sla';

export interface LegalSection {
  headingEn: string;
  headingBn: string;
  bodyEn: string;
  bodyBn: string;
}

export interface LegalDocument {
  key: LegalDocKey;
  titleEn: string;
  titleBn: string;
  updatedEn: string;
  updatedBn: string;
  sections: LegalSection[];
}

export const legalDocuments: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    key: 'privacy',
    titleEn: 'Privacy Policy',
    titleBn: 'গোপনীয়তা নীতি',
    updatedEn: 'Effective: December 4, 2026',
    updatedBn: 'কার্যকর: ৪ ডিসেম্বর, ২০২৬',
    sections: [
      {
        headingEn: '1. Data Collection & Purpose Limitation',
        headingBn: '১. তথ্য সংগ্রহ ও ব্যবহারের সীমা',
        bodyEn:
          'MRIS Technologies Co LIMITED collects only the contact and architectural inquiry information you voluntarily submit via our consultation, support ticket, career application, or briefing forms. We never sell or rent client data to third parties.',
        bodyBn:
          'এমআরআইএস টেকনোলজিস কো লিমিটেড শুধুমাত্র কনসালটেশন, সাপোর্ট টিকিট, ক্যারিয়ার বা নিউজলেটার ফর্মের মাধ্যমে আপনার প্রদত্ত প্রয়োজনীয় তথ্য সংগ্রহ করে। কোনো গ্রাহকের তথ্য তৃতীয় পক্ষের কাছে বিক্রি বা হস্তান্তর করা হয় না।'
      },
      {
        headingEn: '2. Encryption & Regional Data Residency',
        headingBn: '২. এনক্রিপশন ও ডেটা সংরক্ষণ',
        bodyEn:
          'All inquiries and enterprise project artifacts are protected in transit using TLS 1.3 and at rest using AES-256 encryption, compliant with GDPR, CCPA, and international enterprise privacy frameworks.',
        bodyBn:
          'সকল তথ্য ট্রান্সিটে TLS 1.3 এবং সংরক্ষণে AES-256 এনক্রিপশন দ্বারা সুরক্ষিত থাকে এবং GDPR ও CCPA আন্তর্জাতিক গোপনীয়তা নীতিমালা মেনে চলে।'
      },
      {
        headingEn: '3. Local Storage & Offline Caching',
        headingBn: '৩. লোকাল স্টোরেজ ও অফলাইন ক্যাশিং',
        bodyEn:
          'This Progressive Web App stores interface preferences (selected language, privacy consent) and cached static assets locally on your device for instant loading and offline continuity.',
        bodyBn:
          'এই প্রগ্রেসিভ ওয়েব অ্যাপটি দ্রুত লোডিং এবং অফলাইন ব্যবহারের জন্য শুধুমাত্র ভাষা পছন্দ ও প্রয়োজনীয় স্ট্যাটিক ফাইল আপনার ডিভাইসে সংরক্ষণ করে।'
      }
    ]
  },
  terms: {
    key: 'terms',
    titleEn: 'Terms of Service',
    titleBn: 'ব্যবহারের শর্তাবলী',
    updatedEn: 'Effective: December 4, 2026',
    updatedBn: 'কার্যকর: ৪ ডিসেম্বর, ২০২৬',
    sections: [
      {
        headingEn: '1. Enterprise Engagements & SOW',
        headingBn: '১. এন্টারপ্রাইজ চুক্তি ও স্কোপ',
        bodyEn:
          'Cost estimates and timelines produced by our interactive Cost Estimator are indicative planning baselines. Binding commercial deliverables, milestones, and IP assignments are governed exclusively by a countersigned Master Services Agreement (MSA) and Statement of Work (SOW).',
        bodyBn:
          'কস্ট এস্টিমেটর থেকে প্রাপ্ত হিসাব একটি প্রাথমিক পরিকল্পনা ধারণা। চূড়ান্ত ডেলিভারেবল, সময়সীমা ও মেধাস্বত্ব উভয় পক্ষের স্বাক্ষরিত মাস্টার সার্ভিস অ্যাগ্রিমেন্ট (MSA) ও স্টেটমেন্ট অফ ওয়ার্ক (SOW) দ্বারা নির্ধারিত হয়।'
      },
      {
        headingEn: '2. Intellectual Property',
        headingBn: '২. মেধাস্বত্ব অধিকার',
        bodyEn:
          'Upon final milestone settlement under an active enterprise contract, custom source code and architectural documentation authored specifically for the client transfer to the client per the signed IP schedule.',
        bodyBn:
          'চুক্তির চূড়ান্ত পেমেন্ট সম্পন্ন হলে গ্রাহকের জন্য নির্মিত কাস্টম সোর্স কোড ও আর্কিটেকচারাল ডকুমেন্টেশনের মালিকানা চুক্তি অনুযায়ী গ্রাহকের নিকট হস্তান্তরিত হয়।'
      }
    ]
  },
  security: {
    key: 'security',
    titleEn: 'Security Whitepaper',
    titleBn: 'নিরাপত্তা ও কমপ্লায়েন্স ডকুমেন্ট',
    updatedEn: 'Audit Cycle: 2026',
    updatedBn: 'অডিট চক্র: ২০২৬',
    sections: [
      {
        headingEn: '1. ISO 27001 & SOC 2 Type II Controls',
        headingBn: '১. ISO 27001 ও SOC 2 টাইপ ২ সুরক্ষা',
        bodyEn:
          'Our engineering hubs in New York, London, and Singapore enforce hardware MFA, ephemeral least-privilege cloud credentials, automated SAST/DAST scanning, and continuous vulnerability disclosure monitoring.',
        bodyBn:
          'নিউইয়র্ক, লন্ডন ও সিঙ্গাপুরের প্রতিটি ইঞ্জিনিয়ারিং হাবে হার্ডওয়্যার এমএফএ, সর্বনিম্ন প্রিভিলেজ অ্যাক্সেস এবং স্বয়ংক্রিয় সিকিউরিটি স্ক্যানিং বাধ্যতামূলকভাবে অনুসরণ করা হয়।'
      },
      {
        headingEn: '2. Responsible Vulnerability Disclosure',
        headingBn: '২. নিরাপত্তা ত্রুটি রিপোর্টিং (RFC 9116)',
        bodyEn:
          'Security researchers may inspect /.well-known/security.txt or contact security@mris-technologies.com to report potential vulnerabilities under our coordinated 24-hour acknowledgment policy.',
        bodyBn:
          'যেকোনো নিরাপত্তা গবেষক /.well-known/security.txt অথবা security@mris-technologies.com ইমেইলের মাধ্যমে ২৪ ঘণ্টার মধ্যে দ্রুত রেসপন্সসহ নিরাপত্তা সংক্রান্ত তথ্য জানাতে পারেন।'
      }
    ]
  },
  sla: {
    key: 'sla',
    titleEn: 'SLA Commitments',
    titleBn: 'এসএলএ ও আপটাইম প্রতিশ্রুতি',
    updatedEn: 'Guarantee Tier: Enterprise 99.99%',
    updatedBn: 'গ্যারান্টি স্তর: এন্টারপ্রাইজ ৯৯.৯৯%',
    sections: [
      {
        headingEn: '1. Multi-Region Availability Guarantee',
        headingBn: '১. মাল্টি-রিজিয়ন আপটাইম গ্যারান্টি',
        bodyEn:
          'Managed production Kubernetes and database clusters are architected across independent availability zones with automated failover to deliver 99.98%–99.99% contractual monthly uptime.',
        bodyBn:
          'আমাদের ম্যানেজড কুবারনেটিস ও ডেটাবেস ক্লাস্টার একাধিক স্বতন্ত্র জোনে পরিচালিত হয়, যা স্বয়ংক্রিয় ফেইলওভারসহ মাসে ৯৯.৯৮%–৯৯.৯৯% আপটাইম নিশ্চিত করে।'
      },
      {
        headingEn: '2. Incident Response Windows',
        headingBn: '২. জরুরি সাড়া প্রদানের সময়সীমা',
        bodyEn:
          'Urgent Sev-1 production incidents receive principal engineer triage within 15 minutes (24/7/365), High priority within 1 hour, and Medium architectural inquiries within 4 business hours.',
        bodyBn:
          'জরুরি Sev-1 সমস্যার ক্ষেত্রে ১৫ মিনিটের মধ্যে (২৪/৭), উচ্চ অগ্রাধিকারে ১ ঘণ্টার মধ্যে এবং মাঝারি পর্যায়ের অনুরোধে ৪ কর্মঘণ্টার মধ্যে আমাদের ইঞ্জিনিয়াররা সাড়া প্রদান করেন।'
      }
    ]
  }
};
