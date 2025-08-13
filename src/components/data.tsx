import { Target, Building, TrendingUp } from 'lucide-react';
import type { RoadmapData, RoadmapStep } from './types';

export const scaleData: RoadmapData = {
  title: 'Dream 100 Club Journey',
  subtitle: 'Hand-holding for 100x Growth',
  features: [
    'Dedicated business coach and accountability partner',
    'Goal Tracking and In-depth analysis',
    'Foundation, Capacity Building and Expansion'
  ],
  categories: [
    {
      id: 'foundation',
      name: 'Foundation',
      description: 'Build core fundamentals',
      icon: <Target className="w-6 h-6" />,
      color: 'blue',
      gradient: 'from-blue-600 to-purple-600',
      steps: [
        {
          id: 1,
          title: 'Mindset Development',
          description: 'Transform your thinking patterns and develop a growth-oriented mindset',
          icon: '🧠',
          substeps: [
            'Limiting Belief identification and transformation',
            'Challenges assessment and strategic planning',
            '100X vision board creation and visualization'
          ]
        },
        {
          id: 2,
          title: 'ICP Development',
          description: 'Define your ideal customer profile and create targeted strategies',
          icon: '🎯',
          substeps: [
            'Basic Information gathering and analysis',
            'Emotional Rewards mapping and understanding',
            'User, Buyer and Influencer Profile development',
            'ICP layer structuring and optimization'
          ]
        },
        {
          id: 3,
          title: 'Product Development',
          description: 'Build and validate your product-market fit',
          icon: '📦',
          substeps: [
            'Identifying Primary features and core value',
            'Secondary Features enhancement and differentiation',
            'Product Market Fit validation and optimization'
          ]
        }
      ]
    },
    {
      id: 'capacity',
      name: 'Capacity Building',
      description: 'Develop systems & processes',
      icon: <Building className="w-6 h-6" />,
      color: 'blue',
      gradient: 'from-blue-600 to-purple-600',
      steps: [
        {
          id: 4,
          title: 'Team Capacity Building',
          description: 'Build efficient organizational structure and leadership',
          icon: '👥',
          substeps: [
            'Identify core and non-core teams',
            'Develop team structure for core operations',
            'Develop down-line leadership - core positions',
            'Develop down-line teams and hierarchies',
            'Develop side-line leadership capabilities',
            'Develop side-line teams and support',
            'Floor Meetings & decision-making processes',
            'Incentive & Motivation systems implementation'
          ]
        },
        {
          id: 5,
          title: 'Sales Capacity Building',
          description: 'Implement systematic sales processes and revenue generation',
          icon: '🚀',
          substeps: [
            'Identify sales target and revenue goals',
            'Lead Number optimization and tracking',
            'Sales goal setting (Manager level)',
            'Identifying ABV gap and opportunities',
            'ABV Goal establishment and monitoring',
            'Customer Acquisition (Loss Leader) strategies',
            'Sales review system and performance analysis'
          ]
        },
        {
          id: 6,
          title: 'Process Capacity Building',
          description: 'Streamline operations and implement automated systems',
          icon: '⚙️',
          substeps: [
            'Identify core & non-core processes',
            'Information & Decision flow optimization',
            'Conflict resolutions flow establishment',
            'Automated System and Process implementation'
          ]
        },
        {
          id: 7,
          title: 'Financial Capacity Building',
          description: 'Optimize financial systems and cash flow management',
          icon: '💰',
          substeps: [
            'Financial planning and budgeting systems',
            'Cash flow optimization and monitoring',
            'Investment strategies and capital allocation',
            'Financial reporting and analysis'
          ]
        }
      ]
    },
    {
      id: 'scaleup',
      name: 'Scale-up',
      description: 'Expand & grow operations',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'blue',
      gradient: 'from-blue-600 to-purple-600',
      steps: [
        {
          id: 8,
          title: 'CX Capacity Building',
          description: 'Build comprehensive customer experience systems',
          icon: '💎',
          substeps: [
            'Customer journey mapping and optimization',
            'Service delivery standardization',
            'Customer feedback and improvement systems',
            'Customer retention and loyalty programs'
          ]
        },
        {
          id: 9,
          title: 'Management Team Building',
          description: 'Develop leadership capabilities and organizational structure',
          icon: '👑',
          substeps: [
            'HO structure development and optimization',
            'Functional Team Capacity building and training'
          ]
        },
        {
          id: 10,
          title: 'Expansion',
          description: 'Scale to new markets and develop additional opportunities',
          icon: '🌍',
          substeps: [
            'Customer Segment Expansion strategies',
            'Product Expansion and diversification',
            'Region Expansion and market penetration'
          ]
        }
      ]
    }
  ]
};

export const salesBoosterSteps: RoadmapStep[] = [
  {
    id: 1,
    title: 'Customer Profiling',
    description: 'Deep dive into understanding your ideal customer and their needs',
    icon: '👤',
    substeps: [
      'Customer demographic analysis',
      'Pain point identification',
      'Buying behavior patterns',
      'Decision-making process mapping'
    ]
  },
  {
    id: 2,
    title: 'Sales Framework',
    description: 'Establish a systematic approach to your sales process',
    icon: '📋',
    substeps: [
      'Sales funnel design and optimization',
      'Lead qualification criteria',
      'Sales scripts and templates',
      'CRM system setup and management'
    ]
  },
  {
    id: 3,
    title: 'Relationship Building',
    description: 'Master the art of building trust and rapport with prospects',
    icon: '🤝',
    substeps: [
      'Active listening techniques',
      'Trust-building strategies',
      'Communication style adaptation',
      'Follow-up systems and timing'
    ]
  },
  {
    id: 4,
    title: 'Objection Handling',
    description: 'Learn to address concerns and overcome sales obstacles',
    icon: '🛡️',
    substeps: [
      'Common objection identification',
      'Response strategies and techniques',
      'Price objection management',
      'Timing and urgency creation'
    ]
  },
  {
    id: 5,
    title: 'Closing Techniques',
    description: 'Master various closing strategies to seal the deal',
    icon: '✅',
    substeps: [
      'Trial close methods',
      'Assumptive closing techniques',
      'Alternative choice closing',
      'Urgency and scarcity tactics'
    ]
  },
  {
    id: 6,
    title: 'Performance Analytics',
    description: 'Track, measure, and optimize your sales performance',
    icon: '📊',
    substeps: [
      'Key metrics identification and tracking',
      'Conversion rate optimization',
      'Sales cycle analysis',
      'ROI measurement and improvement'
    ]
  }
];