export interface PortfolioProject {
  id: string
  title: string
  category: string
  description: string
  tags: string[]
  accentColor: string
}

export const portfolio: PortfolioProject[] = [
  {
    id: '1',
    title: 'FinFlow Banking Platform',
    category: 'web-mobile-development',
    description: 'Next-gen banking dashboard for enterprise clients with real-time analytics.',
    tags: ['React', 'Node.js', 'Fintech'],
    accentColor: '#E8382A',
  },
  {
    id: '2',
    title: 'Nexus DApp Ecosystem',
    category: 'web3-blockchain',
    description: 'Complete Web3 platform with smart contracts and decentralized finance features.',
    tags: ['Solidity', 'Web3', 'DeFi'],
    accentColor: '#E8382A',
  },
  {
    id: '3',
    title: 'Luna Mobile Game',
    category: 'game-development',
    description: '3D mobile game with 500K+ downloads and thriving player community.',
    tags: ['Unity', 'Mobile', 'Gaming'],
    accentColor: '#E8382A',
  },
  {
    id: '4',
    title: 'TechBrand Identity System',
    category: 'graphics-printing',
    description: 'Complete visual identity system for a Series B SaaS startup.',
    tags: ['Branding', 'Design System', 'Identity'],
    accentColor: '#E8382A',
  },
  {
    id: '5',
    title: 'GrowthHub Social Strategy',
    category: 'social-media-management',
    description: 'Managed 3M+ impressions and 45K followers for e-commerce brand.',
    tags: ['Content', 'Paid Ads', 'Growth'],
    accentColor: '#E8382A',
  },
  {
    id: '6',
    title: 'BrandStory Explainer Series',
    category: 'video-production',
    description: '6-episode video series that increased conversions by 34%.',
    tags: ['Video', 'Motion', 'Production'],
    accentColor: '#E8382A',
  },
  {
    id: '7',
    title: 'CloudSync Dashboard',
    category: 'ui-ux-design',
    description: 'Award-winning SaaS interface with accessibility-first approach.',
    tags: ['Design', 'UX', 'SaaS'],
    accentColor: '#E8382A',
  },
  {
    id: '8',
    title: 'Web3Market NFT Platform',
    category: 'web3-blockchain',
    description: 'NFT marketplace with 50K+ collectors and $2M trading volume.',
    tags: ['NFT', 'Web3', 'Smart Contracts'],
    accentColor: '#E8382A',
  },
  {
    id: '9',
    title: 'EduFlow Learning App',
    category: 'web-mobile-development',
    description: 'Cross-platform education app used by 100K+ students worldwide.',
    tags: ['Mobile', 'EdTech', 'React Native'],
    accentColor: '#E8382A',
  },
]
