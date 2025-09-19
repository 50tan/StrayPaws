export const COLORS = {
  primary: {
    bone: '#FFF6ED',
    teal: '#38B2AC',
    coral: '#FF7B7B',
    grey: '#F4F4F6',
    slate: '#2D3748',
  },
  gradients: {
    primary: 'from-teal-500 to-coral-500',
    hero: 'from-bone-50 via-white to-teal-50',
  }
} as const;

export const SPACING = {
  section: 'py-16',
  card: 'p-6',
  rounded: 'rounded-3xl',
  roundedSm: 'rounded-2xl',
} as const;

export const ANIMATIONS = {
  hover: 'hover:scale-105 transition-all duration-200',
  bounce: 'hover:animate-bounce',
  pulse: 'animate-pulse',
  wag: 'animate-wag',
} as const;

export const EMERGENCY_CONTACTS = {
  helpline: '+91-XXXX-XXXXXX',
  email: 'help@straypaws.org',
  rabies_hotline: '+91-XXXX-RABIES',
} as const;

export const DONATION_TIERS = [
  { amount: 500, impact: '1 complete vaccination series for a dog' },
  { amount: 2000, impact: '1 QR collar + lifetime tracking for a dog' },
  { amount: 3000, impact: '1 sterilization surgery + 7-day recovery care' },
  { amount: 5000, impact: '1 month of feeding for 10 dogs' },
  { amount: 10000, impact: 'Emergency medical treatment for 5 dogs' },
] as const;

export const INCIDENT_TYPES = [
  { value: 'aggressive', label: 'Aggressive Behavior', icon: '⚠️' },
  { value: 'sick', label: 'Sick/Unwell', icon: '🤒' },
  { value: 'injured', label: 'Injured', icon: '🩹' },
  { value: 'trapped', label: 'Trapped/Stuck', icon: '🆘' },
  { value: 'missing', label: 'Missing Dog', icon: '❓' },
  { value: 'other', label: 'Other', icon: '📝' }
] as const;

export const SEVERITY_LEVELS = [
  { 
    value: 'low', 
    label: 'Low Priority', 
    color: 'bg-green-100 text-green-800', 
    description: 'Non-urgent, routine check' 
  },
  { 
    value: 'medium', 
    label: 'Medium Priority', 
    color: 'bg-yellow-100 text-yellow-800', 
    description: 'Needs attention within 24 hours' 
  },
  { 
    value: 'high', 
    label: 'High Priority', 
    color: 'bg-red-100 text-red-800', 
    description: 'Urgent - immediate rescue needed' 
  }
] as const;