export interface Service {
  id: string
  slug: string
  name: string
  icon: string
  shortDescription: string
  longDescription: string
  features: string[]
  relatedServices: string[]
}

export const services: Service[] = [
  {
    id: '1',
    slug: 'web-mobile-development',
    name: 'Web & Mobile Development',
    icon: 'Code',
    shortDescription: 'Full-stack development for web, iOS, and Android platforms.',
    longDescription: 'From corporate websites and e-commerce platforms to custom SaaS dashboards and native mobile apps, we build scalable, performant digital products that drive business growth.',
    features: [
      'Corporate & E-Commerce Sites',
      'SaaS Dashboards & Platforms',
      'Native & Cross-Platform Mobile Apps',
      'Real-Time Integrations',
      'API Development & CMS Integration',
    ],
    relatedServices: ['ui-ux-design', 'web3-blockchain'],
  },
  {
    id: '2',
    slug: 'ui-ux-design',
    name: 'UI/UX Design',
    icon: 'Palette',
    shortDescription: 'User-centered design that transforms your ideas into intuitive digital experiences.',
    longDescription: 'Our design team creates pixel-perfect interfaces backed by comprehensive user research, accessibility-first principles, and responsive design patterns. We deliver design systems and prototypes that serve as blueprints for exceptional products.',
    features: [
      'User Research & Validation',
      'Wireframing & Prototyping',
      'Design System Creation',
      'Accessibility-First Design',
      'Responsive Web Design',
    ],
    relatedServices: ['web-mobile-development', 'web3-blockchain'],
  },
  {
    id: '3',
    slug: 'web3-blockchain',
    name: 'Web3 & Blockchain',
    icon: 'Network',
    shortDescription: 'Smart contracts, DApps, and Web3 solutions for the decentralized future.',
    longDescription: 'We build production-grade blockchain applications, from smart contracts and DApps to NFT marketplaces and wallet integrations. Our expertise spans multiple blockchain networks.',
    features: [
      'Smart Contract Development',
      'DApp Architecture & Development',
      'NFT Marketplaces',
      'Wallet Integration',
      'Token Economics & Design',
    ],
    relatedServices: ['web-mobile-development', 'game-development'],
  },
  {
    id: '4',
    slug: 'game-development',
    name: 'Game Development',
    icon: 'Gamepad2',
    shortDescription: '2D/3D games and gamification solutions for web and mobile.',
    longDescription: 'We create engaging games for mobile and browser platforms using Unity and Unreal Engine. Our team also integrates gamification systems to boost engagement in your applications.',
    features: [
      '2D & 3D Mobile Games',
      'Browser-Based Games',
      'Unity & Unreal Development',
      'Gamification Systems',
      'Cross-Platform Optimization',
    ],
    relatedServices: ['web-mobile-development', 'graphics-printing'],
  },
  {
    id: '5',
    slug: 'graphics-printing',
    name: 'Graphics & Printing',
    icon: 'Image',
    shortDescription: 'Brand identity, logos, and large-format printing solutions.',
    longDescription: 'We design compelling visual identities that define your brand. From logos and business cards to packaging and large-format printing, we deliver cohesive visual systems.',
    features: [
      'Brand Identity & Guidelines',
      'Logo & Icon Design',
      'Business Card & Stationery',
      'Packaging Design',
      'Large-Format Printing',
    ],
    relatedServices: ['ui-ux-design', 'video-production'],
  },
  {
    id: '6',
    slug: 'social-media-management',
    name: 'Social Media Management',
    icon: 'Share2',
    shortDescription: 'Content strategy, paid ads, and community management.',
    longDescription: 'We build your social presence through strategic content planning, paid advertising campaigns, and proactive community engagement. Data-driven strategies that grow your audience.',
    features: [
      'Content Strategy & Calendar',
      'Paid Social Advertising',
      'Community Management',
      'Analytics & Reporting',
      'Influencer Partnerships',
    ],
    relatedServices: ['graphics-printing', 'video-production'],
  },
  {
    id: '7',
    slug: 'video-production',
    name: 'Video & Motion',
    icon: 'Film',
    shortDescription: 'Corporate videos, motion graphics, and video production.',
    longDescription: 'From concept to delivery, we produce high-quality corporate videos, motion graphics, explainer animations, and event coverage that captivate your audience.',
    features: [
      'Corporate Video Production',
      'Motion Graphics & Animation',
      'Explainer Videos',
      'Event Coverage',
      '3D Animation',
    ],
    relatedServices: ['graphics-printing', 'social-media-management'],
  },
]
