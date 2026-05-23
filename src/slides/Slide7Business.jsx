import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { slideBackgrounds } from '../utils/colors';
import { Check } from 'lucide-react';

export default function Slide7Business() {
  const tiers = [
    {
      name: 'Free',
      features: ['Wheel of Life', 'Journaling', 'Limited Coaching'],
      color: 'from-slate-300 to-slate-400',
      delay: 0,
    },
    {
      name: 'Premium',
      features: ['Advanced AI', 'Insights', 'Progress Tracking'],
      color: 'from-blue-400 to-purple-500',
      delay: 0.15,
      highlighted: true,
    },
    {
      name: 'Enterprise',
      features: ['Custom Programs', 'Team Access', 'Analytics'],
      color: 'from-slate-700 to-slate-800',
      delay: 0.3,
    },
  ];

  return (
    <Slide backgroundClass={slideBackgrounds.business}>
      <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Business Model</h1>
          <p className="text-slate-600">Freemium + scalable growth</p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="flex gap-4 justify-center flex-wrap max-w-2xl">
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + tier.delay, duration: 0.6 }}
              className={tier.highlighted ? 'transform scale-105' : ''}
            >
              <div
                className={`bg-gradient-to-br ${tier.color} rounded-2xl p-6 w-40 text-white ${
                  tier.highlighted ? 'ring-2 ring-offset-2 ring-purple-500' : ''
                }`}
              >
                <h3 className="font-bold text-xl mb-4">{tier.name}</h3>
                <ul className="space-y-2 mb-4">
                  {tier.features.map((feature, i) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check size={16} className="mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom message */}
        <motion.p
          className="text-slate-600 text-sm text-center max-w-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          Build a long-term personal growth ecosystem. Expand toward universities, wellness programs, and organizations.
        </motion.p>
      </div>
    </Slide>
  );
}
