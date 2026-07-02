// Mock data for Design Resource Finder

export const stats = {
  fontsFound: 4,
  colorsExtracted: 6,
  resourcesFound: 12,
  matchScore: 92,
  matchLabel: 'High Confidence',
}

export const detectedFonts = [
  {
    id: 1,
    name: 'Bebas Neue',
    sample: 'SHAPE YOUR BODY / SHAPE YOUR LIFE',
    matchScore: 98,
    license: 'Free',
    category: 'Display',
  },
  {
    id: 2,
    name: 'Montserrat Bold',
    sample: 'JOIN NOW',
    matchScore: 95,
    license: 'Free',
    category: 'Sans-serif',
  },
  {
    id: 3,
    name: 'Montserrat Regular',
    sample: 'Unlock your potential and feel the difference.',
    matchScore: 92,
    license: 'Free',
    category: 'Sans-serif',
  },
  {
    id: 4,
    name: 'Oswald',
    sample: 'PUSH YOUR LIMITS',
    matchScore: 87,
    license: 'Free',
    category: 'Display',
  },
]

export const colorPalette = [
  '#0d0d0d',
  '#5c1ed9',
  '#7C3AED',
  '#b89eff',
  '#e8dfff',
  '#f5f5f5',
]

export const designAnalysis = {
  style: 'Modern Fitness',
  layoutType: 'Left Text / Right Image',
  typographyHierarchy: 'Strong Heading, Subheading, CTA',
  moodTone: 'Energetic, Motivational',
  audience: 'Health & Fitness Enthusiasts',
}

export const detectedResources = [
  {
    id: 1,
    name: 'Dumbbell Icon',
    source: 'Flaticon',
    license: 'Free',
    category: 'Icons',
    color: '#7C3AED',
    shape: 'cross',
  },
  {
    id: 2,
    name: 'Abstract Circle',
    source: 'Freepik',
    license: 'Premium',
    category: 'Illustrations',
    color: '#5c1ed9',
    shape: 'circle',
  },
  {
    id: 3,
    name: 'Dot Pattern',
    source: 'Freepik',
    license: 'Free',
    category: 'Vectors',
    color: '#9f67ff',
    shape: 'dots',
  },
  {
    id: 4,
    name: 'Wave Line',
    source: 'Vecteezy',
    license: 'Free',
    category: 'Vectors',
    color: '#b89eff',
    shape: 'wave',
  },
  {
    id: 5,
    name: 'Lightning Bolt',
    source: 'Flaticon',
    license: 'Free',
    category: 'Icons',
    color: '#F59E0B',
    shape: 'lightning',
  },
  {
    id: 6,
    name: 'Running Figure',
    source: 'Freepik',
    license: 'Premium',
    category: 'Illustrations',
    color: '#10B981',
    shape: 'figure',
  },
]

export const webSources = [
  { id: 1, name: 'Freepik', initial: 'Fr', color: '#FF6B6B', description: 'Fitness Ad...', match: 92 },
  { id: 2, name: 'Dribbble', initial: 'Dr', color: '#EA4C89', description: 'Fitness Ad...', match: 85 },
  { id: 3, name: 'Behance', initial: 'Be', color: '#0057FF', description: 'Fitness Ad...', match: 80 },
  { id: 4, name: 'Pinterest', initial: 'Pi', color: '#E60023', description: 'Workout B...', match: 78 },
]

export const aiBackgrounds = [
  { id: 1, gradient: 'from-slate-900 via-purple-900 to-slate-800', label: 'Dark Space' },
  { id: 2, gradient: 'from-purple-900 via-blue-900 to-indigo-900', label: 'Deep Purple' },
  { id: 3, gradient: 'from-violet-600 via-purple-600 to-blue-600', label: 'Vibrant Flow' },
  { id: 4, gradient: 'from-slate-800 via-slate-700 to-purple-900', label: 'Midnight' },
  { id: 5, gradient: 'from-indigo-900 via-purple-800 to-pink-900', label: 'Aurora' },
  { id: 6, gradient: 'from-gray-900 via-purple-950 to-gray-800', label: 'Subtle Dark' },
]

export const historyItems = [
  {
    id: 1,
    name: 'Fitness_Campaign_v2.png',
    analyzedDate: 'Oct 12, 2023',
    matchScore: 98,
    palette: ['#7C3AED', '#0d0d0d', '#e8dfff', '#b89eff'],
    extraColors: 4,
    fonts: 4,
    assets: 12,
    category: 'Ad Banners',
    gradient: 'from-pink-600 via-purple-700 to-black',
    bgLabel: 'FUEL YOUR AMBITION',
  },
  {
    id: 2,
    name: 'SaaS_Dashboard_Final.j...',
    analyzedDate: 'Oct 10, 2023',
    matchScore: 94,
    palette: ['#06B6D4', '#10B981', '#1e293b'],
    extraColors: 2,
    fonts: 2,
    assets: 28,
    category: 'UI Components',
    gradient: 'from-cyan-100 via-teal-50 to-white',
    bgLabel: 'Dashboard',
  },
  {
    id: 3,
    name: 'EcoEnergy_Logo_v4.pdf',
    analyzedDate: 'Oct 08, 2023',
    matchScore: 91,
    palette: ['#065f46', '#10B981', '#d1fae5'],
    extraColors: 1,
    fonts: 1,
    assets: 5,
    category: 'Logos',
    gradient: 'from-gray-50 to-gray-100',
    bgLabel: 'AURA',
  },
  {
    id: 4,
    name: 'Coffee_Ad_Instagram.w...',
    analyzedDate: 'Oct 05, 2023',
    matchScore: 89,
    palette: ['#78350f', '#d97706', '#fef3c7'],
    extraColors: 3,
    fonts: 3,
    assets: 18,
    category: 'Ad Banners',
    gradient: 'from-amber-900 via-amber-700 to-amber-500',
    bgLabel: 'SHOP NOW',
  },
  {
    id: 5,
    name: 'TechSummit_Poster.ai',
    analyzedDate: 'Oct 03, 2023',
    matchScore: 97,
    palette: ['#ec4899', '#7C3AED', '#0d0d0d'],
    extraColors: 5,
    fonts: 5,
    assets: 42,
    category: 'Illustrations',
    gradient: 'from-black via-purple-900 to-black',
    bgLabel: 'TECH SUMMIT',
  },
  {
    id: 6,
    name: 'Architecture_Spread.png',
    analyzedDate: 'Sep 28, 2023',
    matchScore: 92,
    palette: ['#0d0d0d', '#9ca3af', '#d1d5db'],
    extraColors: 0,
    fonts: 2,
    assets: 11,
    category: 'Web Layouts',
    gradient: 'from-gray-100 to-white',
    bgLabel: 'Architecture',
  },
]

export const recentlyAnalyzed = [
  {
    id: 1,
    name: 'fitness_banner.png',
    analyzedAgo: '2h ago',
    gradient: 'from-pink-600 via-purple-700 to-black',
  },
  {
    id: 2,
    name: 'saas_landing_v2.jpg',
    analyzedAgo: 'yesterday',
    gradient: 'from-violet-500 via-purple-600 to-blue-600',
  },
  {
    id: 3,
    name: 'social_app_mockup.w...',
    analyzedAgo: '3 days ago',
    gradient: 'from-rose-100 via-pink-50 to-white',
  },
  {
    id: 4,
    name: 'bistro_menu_final.pdf',
    analyzedAgo: '5 days ago',
    gradient: 'from-amber-50 via-orange-50 to-white',
  },
]
