
import React from 'react';
import { Layout, CreditCard, Code, GraduationCap, ShoppingBag, Building2, Briefcase, Guitar, Rocket, Heart, TrendingUp, Users, CarFront, Landmark } from 'lucide-react';
import { Service, JobPosition } from './types';

export const SERVICES: Service[] = [
  {
  id: 'motor-vehicle-parts',
  title: 'Motor Vehicle Parts and Accessories',
  description: 'We supply motor vehicle parts and accessories for individual vehicle owners, workshops, and fleet operators.',
  icon: 'CarFront',
  category: 'Automotive',
  code: '4530',
  benefits: [
    'Vehicle parts and accessory sourcing',
    'Solutions for workshops and fleet operators',
    'Support for personal and commercial vehicles'
  ]
},
  {
  id: 'computer-programming',
  title: 'Computer Programming',
  description: 'We design, build, and maintain software tailored to the needs of businesses, organisations, and public-facing services.',
  icon: 'Code',
  category: 'Software',
  code: '6201',
  benefits: [
    'Custom web and mobile applications',
    'Cloud software and system integrations',
    'Application maintenance and technical support'
  ]
},
{
  id: 'financial-services',
  title: 'Financial Services',
  description: 'We provide financial services, including loan solutions, for individuals and businesses that need accessible and practical financing.',
  icon: 'Landmark',
  category: 'Financial',
  code: '6419',
  benefits: [
    'Personal and business loans',
    'Clear application and repayment terms',
    'Financing designed around customer needs'
  ]
}
];

export const CORE_VALUES = [
  "Quality Parts. Reliable Mobility.",
  "Innovation That Solves Real Problems.",
  "Responsible Finance. Opportunity for Growth."
];


export const INDUSTRIES = [
  { name: 'Education', icon: <GraduationCap className="w-5 h-5" /> },
  { name: 'Finance', icon: <Building2 className="w-5 h-5" /> },
  { name: 'Entertainment', icon: <Guitar className="w-5 h-5" /> },
  { name: 'Retail', icon: <ShoppingBag className="w-5 h-5" /> },
  { name: 'Enterprise', icon: <Briefcase className="w-5 h-5" /> },
];

export const JOBS: JobPosition[] = [
  {
    id: 'dev-2026',
    title: 'Software Developer',
    department: 'Engineering',
    location: 'Hybrid (Remote + Kitwe)',
    type: 'Part-time (Paid)',
    commitment: '8–18 hours per week',
    startDate: 'January 2026',
    compensation: 'K50 – K150 per hour',
    technologies: ['Python/Django', 'React/React Native', 'Node.js', 'HTML/CSS/JavaScript', 'TypeScript', 'PostgreSQL', 'Cloud(AWS(EC2,S3), Google Cloud)'],
    requirements: [
      'Ability to commit 6–8 hrs/week',
      'Willingness to learn and take feedback',
      'Entry-level to junior proficiency in core stack'
    ],
    responsibilities: [
      'Support ongoing SaaS and client projects',
      'Maintain version control via Git',
      'Explore AI tools and LLM integrations'
    ]
  },
  {
    id: 'mkt-2026',
    title: 'Digital Marketing Assistant',
    department: 'Marketing',
    location: 'Hybrid (Occasional field work)',
    type: 'Part-time (Paid)',
    commitment: '6–8 hours per week',
    startDate: 'January 2026',
    compensation: 'K50 – K150 per hour',
    requirements: [
      'Proficiency in Spreadsheets (Google Sheets / Excel)',
      'Strong communication skills',
      'Basic digital literacy'
    ],
    responsibilities: [
      'Manage and schedule social media content',
      'Assist with product campaigns',
      'Collect feedback and performance data'
    ]
  },
  {
    id: 'cfo-2026',
    title: 'Chief Financial Officer (CFO)',
    department: 'Executive',
    location: 'Remote',
    type: 'Equity-based (Unpaid)',
    commitment: 'Flexible / Strategic',
    startDate: 'January 2026',
    compensation: 'Equity Only',
    requirements: [
      'Diploma/Degree in Accounting, Finance or related',
      'Understanding of financial statements',
      'Willingness to grow with a startup'
    ],
    responsibilities: [
      'Prepare financial projections and budgets',
      'Support investor readiness and fundraising',
      'Structure financial policies and controls'
    ]
  }
];

export const CULTURE_POINTS = [
  {
    title: 'Growth-Oriented',
    desc: 'We believe learning never stops. From self-taught developers to seasoned professionals, we value curiosity, discipline, and continuous improvement.',
    icon: <TrendingUp className="w-6 h-6 text-indigo-600" />
  },
  {
    title: 'Inclusive & Purpose-Driven',
    desc: 'We’re building technology for Africa, by people who care deeply about local impact and long-term change.',
    icon: <Heart className="w-6 h-6 text-indigo-600" />
  },
  {
    title: 'Impact That Matters',
    desc: 'Your work contributes to practical outcomes across software, automotive supply, and financial services.',
    icon: <Users className="w-6 h-6 text-indigo-600" />
  }
];


export const ICON_MAP: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-6 h-6" />,
  CreditCard: <CreditCard className="w-6 h-6" />,
  Code: <Code className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  ShoppingBag: <ShoppingBag className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
  Briefcase: <Briefcase className="w-6 h-6" />,
  Guitar: <Guitar className="w-6 h-6" />,
  Rocket: <Rocket className="w-6 h-6" />,
  CarFront: <CarFront className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />
};
