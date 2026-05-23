import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { slideBackgrounds } from '../utils/colors';
import { Heart, Lightbulb, Briefcase } from 'lucide-react';

export default function Slide8Impact() {
  const sdgGoals = [
    { icon: Heart, label: 'Health', color: 'text-red-500' },
    { icon: Lightbulb, label: 'Education', color: 'text-yellow-500' },
    { icon: Briefcase, label: 'Work', color: 'text-blue-500' },
  ];

  return (
    <Slide backgroundClass={slideBackgrounds.impact}>
      <div className="flex flex-col items-center justify-center h-full gap-8 p-6 relative overflow-hidden">
        {/* Rising Sun SVG */}
        <motion.svg
          viewBox="0 0 200 200"
          width="180"
          height="180"
          className="absolute top-0 opacity-30"
        >
          <motion.circle
            cx="100"
            cy="100"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-orange-400"
            initial={{ r: 20 }}
            animate={{ r: 60 }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <circle cx="100" cy="100" r="30" fill="currentColor" className="text-orange-400" />
        </motion.svg>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center relative z-10"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Impact & Vision</h1>
          <p className="text-white/80">Aligned with UN Sustainable Development Goals</p>
        </motion.div>

        {/* SDG Icons */}
        <div className="flex gap-6 relative z-10">
          {sdgGoals.map((goal, i) => {
            const Icon = goal.icon;
            return (
              <motion.div
                key={goal.label}
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
              >
                <motion.div
                  className={`bg-white/20 backdrop-blur-md rounded-full p-4 mb-2 border border-white/30 ${goal.color}`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                >
                  <Icon size={28} />
                </motion.div>
                <p className="text-white text-sm font-medium">{goal.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Walking figures */}
        <div className="flex gap-8 relative z-10">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="text-4xl"
              animate={{ x: [0, 20, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              👤
            </motion.div>
          ))}
        </div>

        {/* Bottom message */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-2xl px-6 py-6 border border-white/20 max-w-sm relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <p className="text-white text-sm text-center">
            Helping people become more self-aware, emotionally balanced, and intentional about their lives.
          </p>
        </motion.div>
      </div>
    </Slide>
  );
}
