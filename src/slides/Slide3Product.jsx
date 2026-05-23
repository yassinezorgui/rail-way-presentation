import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import AnimatedWheelOfLife from '../components/AnimatedWheelOfLife';
import { slideBackgrounds } from '../utils/colors';
import { Heart, BookOpen, MessageCircle } from 'lucide-react';

export default function Slide3Product() {
  const cards = [
    {
      icon: Heart,
      title: 'Wheel of Life',
      desc: 'Assess your life balance across multiple dimensions',
      color: 'from-red-400 to-pink-500',
    },
    {
      icon: BookOpen,
      title: 'Guided Journaling',
      desc: 'Reflect deeply with personalized prompts',
      color: 'from-blue-400 to-purple-500',
    },
    {
      icon: MessageCircle,
      title: 'AI Coach (Riley)',
      desc: 'Get personalized guidance through voice',
      color: 'from-green-400 to-emerald-500',
    },
  ];

  return (
    <Slide backgroundClass={slideBackgrounds.product}>
      <div className="flex flex-col items-center justify-center h-full gap-6 p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Product Experience</h1>
          <p className="text-slate-600">Visual, conversational, and adaptive</p>
        </motion.div>

        {/* Product cards */}
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.6 }}
              className="w-full max-w-sm"
            >
              <div className={`bg-gradient-to-br ${card.color} rounded-2xl p-6 text-white shadow-lg`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-white/20 rounded-lg p-3">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{card.title}</h3>
                    <p className="text-white/80 text-sm">{card.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Bottom message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center text-slate-600 text-sm max-w-xs mt-6"
        >
          Success is not measured only by output, but by well-being, consistency, and personal growth.
        </motion.p>
      </div>
    </Slide>
  );
}
