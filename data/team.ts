export interface TeamMember {
  id: string
  name: string
  initials: string
  role: string
  social: {
    linkedin?: string
    twitter?: string
  }
}

export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Akande Olawale',
    initials: 'AO',
    role: 'Founder & Creative Director',
    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
  {
    id: '2',
    name: 'Chioma Amadi',
    initials: 'CA',
    role: 'Lead Product Designer',
    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
  {
    id: '3',
    name: 'David Chen',
    initials: 'DC',
    role: 'Senior Full-Stack Engineer',
    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
  {
    id: '4',
    name: 'Sarah Johnson',
    initials: 'SJ',
    role: 'Head of Strategy',
    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
]
