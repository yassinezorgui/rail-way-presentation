export const colors = {
  primary: '#3b82f6', // Blue
  secondary: '#f97316', // Orange
  accent: '#ec4899', // Pink
  success: '#22c55e', // Green
  warning: '#eab308', // Yellow
  error: '#ef4444', // Red
  dark: '#0f172a', // Slate-900
  light: '#f8fafc', // Slate-50
};

export const gradients = {
  journeyBlue: 'from-blue-500 via-purple-500 to-orange-500',
  trust: 'from-green-400 via-blue-500 to-purple-600',
  warmSunrise: 'from-orange-400 via-yellow-300 to-pink-300',
  dusk: 'from-orange-500 via-pink-500 to-purple-700',
  calm: 'from-blue-300 via-purple-300 to-pink-200',
  energetic: 'from-yellow-300 via-red-300 to-pink-300',
  mindful: 'from-emerald-400 via-cyan-500 to-blue-600',
};

export const moodGradients = {
  positive: 'from-green-400 to-emerald-600',
  neutral: 'from-blue-400 to-slate-600',
  negative: 'from-red-400 to-pink-600',
  thoughtful: 'from-purple-400 to-indigo-600',
};

export const slideBackgrounds = {
  problem: 'bg-gradient-to-br from-slate-900 via-red-950 to-slate-900',
  solution: `bg-gradient-to-br ${gradients.journeyBlue}`,
  product: 'bg-gradient-to-br from-slate-50 to-blue-50',
  riley: `bg-gradient-to-br ${gradients.calm}`,
  tech: `bg-gradient-to-br ${gradients.trust}`,
  market: 'bg-gradient-to-br from-green-50 via-blue-50 to-purple-50',
  business: 'bg-gradient-to-br from-slate-100 to-slate-50',
  impact: `bg-gradient-to-br ${gradients.warmSunrise}`,
  closing: 'bg-black',
};
