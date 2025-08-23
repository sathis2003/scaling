import { Target, Building, TrendingUp, Users, Cog, Award, Heart, Globe } from 'lucide-react';
import type { RoadmapData } from './types';

// Mission data converted to roadmap structure
const missions = [
  // Phase 1: Foundation
  { id: 1, name: "Limiting Beliefs Assessment", category: "Mindset", difficulty: "easy", icon: <Target className="w-5 h-5" />, 
    impact: "We help you break through the mental barriers that have been holding you back, so you can think bigger and take bold risks", phase: 1 },
  { id: 2, name: "Challenge Identification", category: "Mindset", difficulty: "easy", icon: <Target className="w-5 h-5" />, 
    impact: "We prepare your team to tackle growth challenges head-on instead of being caught off guard when they arise", phase: 1 },
  { id: 3, name: "100X Vision Board Creation", category: "Mindset", difficulty: "medium", icon: <Target className="w-5 h-5" />, 
    impact: "We align your entire team around an audacious vision that gets everyone fired up and focused on the same massive goal", phase: 1 },
  
  { id: 4, name: "User-Buyer-Influencer Mapping", category: "ICP", difficulty: "medium", icon: <Users className="w-5 h-5" />, 
    impact: "We make sure you're targeting the right people who actually have money and decision-making power", phase: 1 },
  { id: 5, name: "Customer Demographics & Psychographics", category: "ICP", difficulty: "easy", icon: <Users className="w-5 h-5" />, 
    impact: "We help you speak your customer's language so your message hits them right where it matters most", phase: 1 },
  { id: 6, name: "Emotional Rewards Validation", category: "ICP", difficulty: "medium", icon: <Users className="w-5 h-5" />, 
    impact: "We discover what really makes your customers tick emotionally, creating deeper loyalty that competitors can't match", phase: 1 },
  { id: 7, name: "ICP Layer Calculations", category: "ICP", difficulty: "hard", icon: <Users className="w-5 h-5" />, 
    impact: "We fine-tune your targeting so precisely that your conversion rates will make your competitors wonder what you're doing differently", phase: 1 },
  
  { id: 8, name: "Primary Features Definition", category: "Product", difficulty: "medium", icon: <Cog className="w-5 h-5" />, 
    impact: "We help you laser-focus on the features that actually drive revenue instead of getting distracted by nice-to-haves", phase: 1 },
  { id: 9, name: "Secondary Features Development", category: "Product", difficulty: "hard", icon: <Cog className="w-5 h-5" />, 
    impact: "We build the extra touches that make customers stick around and tell their friends about your product", phase: 1 },
  { id: 10, name: "Product-Market Fit Validation", category: "Product", difficulty: "hard", icon: <Cog className="w-5 h-5" />, 
    impact: "We prove your product is ready to scale before you waste money trying to grow something people don't really want", phase: 1 },

  // Phase 2: Capacity Building
  { id: 11, name: "Core vs Non-Core Team Identification", category: "Team", difficulty: "easy", icon: <Users className="w-5 h-5" />, 
    impact: "We help you figure out which roles are worth keeping in-house versus outsourcing, so you invest your money wisely", phase: 2 },
  { id: 12, name: "Team Structure Design", category: "Team", difficulty: "medium", icon: <Users className="w-5 h-5" />, 
    impact: "We build a leadership pipeline so you're not the bottleneck for every decision and can actually take a vacation", phase: 2 },
  { id: 13, name: "Floor Meetings & Decision Framework", category: "Team", difficulty: "medium", icon: <Users className="w-5 h-5" />, 
    impact: "We create systems where decisions get made quickly without endless meetings that waste everyone's time", phase: 2 },
  { id: 14, name: "Incentives & Motivation System", category: "Team", difficulty: "hard", icon: <Users className="w-5 h-5" />, 
    impact: "We design reward systems that make your best people want to stay and your average people want to level up", phase: 2 },
  
  { id: 15, name: "Sales Goals & Lead Numbers", category: "Sales", difficulty: "easy", icon: <TrendingUp className="w-5 h-5" />, 
    impact: "We calculate exactly how many leads you need so you can predict revenue instead of just hoping for the best", phase: 2 },
  { id: 16, name: "Lead Generation Strategy", category: "Sales", difficulty: "medium", icon: <TrendingUp className="w-5 h-5" />, 
    impact: "We build a lead machine that consistently fills your pipeline so you're never scrambling to find customers", phase: 2 },
  { id: 17, name: "ABV Gap Analysis", category: "Sales", difficulty: "hard", icon: <TrendingUp className="w-5 h-5" />, 
    impact: "We identify opportunities to increase your average deal size, sometimes doubling revenue without getting more customers", phase: 2 },
  { id: 18, name: "Loss Leader Acquisition", category: "Sales", difficulty: "medium", icon: <TrendingUp className="w-5 h-5" />, 
    impact: "We use strategic low-price offers to flood your business with new customers who'll buy more expensive stuff later", phase: 2 },
  { id: 19, name: "Sales Review System", category: "Sales", difficulty: "medium", icon: <TrendingUp className="w-5 h-5" />, 
    impact: "We track what's working and what's not so your sales team gets better every month instead of repeating the same mistakes", phase: 2 },
  
  { id: 20, name: "Core vs Non-Core Process Mapping", category: "Operations", difficulty: "easy", icon: <Cog className="w-5 h-5" />, 
    impact: "We eliminate the busy work that's eating up your team's time and energy without adding real value", phase: 2 },
  { id: 21, name: "Information & Decision Flow", category: "Operations", difficulty: "medium", icon: <Cog className="w-5 h-5" />, 
    impact: "We make sure the right information gets to the right people fast, so you can move at startup speed even as you grow", phase: 2 },
  { id: 22, name: "Conflict Resolution Framework", category: "Operations", difficulty: "medium", icon: <Cog className="w-5 h-5" />, 
    impact: "We give you tools to handle team conflicts quickly before they turn into productivity-killing drama", phase: 2 },
  { id: 23, name: "Automated Systems Implementation", category: "Operations", difficulty: "hard", icon: <Cog className="w-5 h-5" />, 
    impact: "We put robots to work on the repetitive stuff so your humans can focus on making money and serving customers", phase: 2 },
  
  { id: 24, name: "Financial Infrastructure Assessment", category: "Finance", difficulty: "easy", icon: <Award className="w-5 h-5" />, 
    impact: "We make sure your books are clean and professional so investors take you seriously and audits don't keep you up at night", phase: 2 },
  { id: 25, name: "Cash Flow Management", category: "Finance", difficulty: "medium", icon: <Award className="w-5 h-5" />, 
    impact: "We help you manage cash like a pro so you never have to stress about making payroll or paying suppliers", phase: 2 },
  { id: 26, name: "Advanced Unit Economics", category: "Finance", difficulty: "hard", icon: <Award className="w-5 h-5" />, 
    impact: "We calculate exactly how much each customer is worth so you know how much you can spend to acquire them profitably", phase: 2 },
  { id: 27, name: "Cost Structure Optimization", category: "Finance", difficulty: "hard", icon: <Award className="w-5 h-5" />, 
    impact: "We find the fat in your budget and trim it without hurting growth, putting more money straight to your bottom line", phase: 2 },
  { id: 28, name: "Profitability Levers", category: "Finance", difficulty: "medium", icon: <Award className="w-5 h-5" />, 
    impact: "We identify the 2-3 things you can adjust to dramatically improve margins without raising prices on customers", phase: 2 },
  { id: 29, name: "Scale-up Budgeting System", category: "Finance", difficulty: "hard", icon: <Award className="w-5 h-5" />, 
    impact: "We create budgets that flex with your growth so you can invest aggressively when times are good and stay lean when they're not", phase: 2 },

  // Phase 3: Scale-up
  { id: 30, name: "CX Assessment & Journey Mapping", category: "Customer Experience", difficulty: "medium", icon: <Heart className="w-5 h-5" />, 
    impact: "We find every friction point that's annoying your customers and fix them so people actually enjoy doing business with you", phase: 3 },
  { id: 31, name: "Customer Success Process", category: "Customer Experience", difficulty: "hard", icon: <Heart className="w-5 h-5" />, 
    impact: "We build systems that make customers feel like VIPs, turning them into raving fans who refer new business", phase: 3 },
  { id: 32, name: "CX Cultural Transformation", category: "Customer Experience", difficulty: "hard", icon: <Heart className="w-5 h-5" />, 
    impact: "We make customer obsession part of your company DNA so everyone thinks like an owner, not just an employee", phase: 3 },
  
  { id: 33, name: "HO Structure Design", category: "Management", difficulty: "medium", icon: <Building className="w-5 h-5" />, 
    impact: "We design a headquarters that gives you visibility and control without micromanaging every little thing", phase: 3 },
  { id: 34, name: "Functional Team Capacity", category: "Management", difficulty: "hard", icon: <Building className="w-5 h-5" />, 
    impact: "We make sure each department can handle 10x growth without falling apart or requiring you to work 100-hour weeks", phase: 3 },
  
  { id: 35, name: "Customer Segment Expansion", category: "Expansion", difficulty: "medium", icon: <Globe className="w-5 h-5" />, 
    impact: "We help you dominate adjacent customer segments using your existing strengths, multiplying your addressable market", phase: 3 },
  { id: 36, name: "Product & Region Expansion", category: "Expansion", difficulty: "hard", icon: <Globe className="w-5 h-5" />, 
    impact: "We guide your expansion into new products and markets so you build an empire instead of just a business", phase: 3 }
];

// Convert missions to roadmap format
export const scaleData: RoadmapData = {
  title: 'Dream 100 Club Mission Journey',
  subtitle: 'Strategic Missions for 100x Growth',
  features: [
    'Mission-based approach with clear impact metrics',
    'Difficulty-graded challenges for systematic progress', 
    'Comprehensive business transformation framework'
  ],
  categories: [
    {
      id: 'foundation',
      name: 'Foundation',
      description: 'Build core fundamentals with strategic missions',
      icon: <Target className="w-6 h-6" />,
      color: 'blue',
      gradient: 'from-blue-600 to-purple-600',
      steps: [
        {
          id: 1,
          title: 'Mindset Missions',
          description: 'Transform thinking patterns and develop growth-oriented mindset',
          icon: '🧠',
          substeps: missions.filter(m => m.phase === 1 && m.category === 'Mindset').map(m => m.name),
          impacts: missions.filter(m => m.phase === 1 && m.category === 'Mindset').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 1 && m.category === 'Mindset').map(m => m.difficulty)
        },
        {
          id: 2,
          title: 'ICP Development Missions',
          description: 'Define ideal customer profile through targeted missions',
          icon: '🎯',
          substeps: missions.filter(m => m.phase === 1 && m.category === 'ICP').map(m => m.name),
          impacts: missions.filter(m => m.phase === 1 && m.category === 'ICP').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 1 && m.category === 'ICP').map(m => m.difficulty)
        },
        {
          id: 3,
          title: 'Product Development Missions',
          description: 'Build and validate product-market fit systematically',
          icon: '📦',
          substeps: missions.filter(m => m.phase === 1 && m.category === 'Product').map(m => m.name),
          impacts: missions.filter(m => m.phase === 1 && m.category === 'Product').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 1 && m.category === 'Product').map(m => m.difficulty)
        }
      ]
    },
    {
      id: 'capacity',
      name: 'Capacity Building',
      description: 'Develop systems & processes through strategic missions',
      icon: <Building className="w-6 h-6" />,
      color: 'blue', 
      gradient: 'from-blue-600 to-purple-600',
      steps: [
        {
          id: 4,
          title: 'Team Capacity Missions',
          description: 'Build efficient organizational structure and leadership',
          icon: '👔',
          substeps: missions.filter(m => m.phase === 2 && m.category === 'Team').map(m => m.name),
          impacts: missions.filter(m => m.phase === 2 && m.category === 'Team').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 2 && m.category === 'Team').map(m => m.difficulty)
        },
        {
          id: 5,
          title: 'Sales Capacity Missions',
          description: 'Implement systematic sales processes and revenue generation',
          icon: '🚀',
          substeps: missions.filter(m => m.phase === 2 && m.category === 'Sales').map(m => m.name),
          impacts: missions.filter(m => m.phase === 2 && m.category === 'Sales').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 2 && m.category === 'Sales').map(m => m.difficulty)
        },
        {
          id: 6,
          title: 'Operations Missions',
          description: 'Streamline operations and implement automated systems',
          icon: '⚙️',
          substeps: missions.filter(m => m.phase === 2 && m.category === 'Operations').map(m => m.name),
          impacts: missions.filter(m => m.phase === 2 && m.category === 'Operations').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 2 && m.category === 'Operations').map(m => m.difficulty)
        },
        {
          id: 7,
          title: 'Financial Capacity Missions',
          description: 'Optimize financial systems and cash flow management',
          icon: '💰',
          substeps: missions.filter(m => m.phase === 2 && m.category === 'Finance').map(m => m.name),
          impacts: missions.filter(m => m.phase === 2 && m.category === 'Finance').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 2 && m.category === 'Finance').map(m => m.difficulty)
        }
      ]
    },
    {
      id: 'scaleup',
      name: 'Scale-up',
      description: 'Expand & grow operations through advanced missions',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'blue',
      gradient: 'from-blue-600 to-purple-600',
      steps: [
        {
          id: 8,
          title: 'Customer Experience Missions',
          description: 'Build comprehensive customer experience systems',
          icon: '💎',
          substeps: missions.filter(m => m.phase === 3 && m.category === 'Customer Experience').map(m => m.name),
          impacts: missions.filter(m => m.phase === 3 && m.category === 'Customer Experience').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 3 && m.category === 'Customer Experience').map(m => m.difficulty)
        },
        {
          id: 9,
          title: 'Management Missions',
          description: 'Develop leadership capabilities and organizational structure',
          icon: '👑',
          substeps: missions.filter(m => m.phase === 3 && m.category === 'Management').map(m => m.name),
          impacts: missions.filter(m => m.phase === 3 && m.category === 'Management').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 3 && m.category === 'Management').map(m => m.difficulty)
        },
        {
          id: 10,
          title: 'Expansion Missions',
          description: 'Scale to new markets and develop additional opportunities',
          icon: '🌍',
          substeps: missions.filter(m => m.phase === 3 && m.category === 'Expansion').map(m => m.name),
          impacts: missions.filter(m => m.phase === 3 && m.category === 'Expansion').map(m => m.impact),
          difficulties: missions.filter(m => m.phase === 3 && m.category === 'Expansion').map(m => m.difficulty)
        }
      ]
    }
  ]
};