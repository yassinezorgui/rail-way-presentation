import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { slideBackgrounds } from '../utils/colors';
import { TrendingUp } from 'lucide-react';

export default function Slide6Market() {
  const keywords = ['Mental Health', 'AI Coaching', 'Wellness', 'Self-Growth'];

  return (
    <Slide backgroundClass={slideBackgrounds.market}>
      <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Market Opportunity</h1>
          <p className="text-slate-600">Fast-growing sectors converge</p>
        </motion.div>

        {/* Growth Chart */}
        <motion.div
          className="relative w-full max-w-sm h-40 bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <svg viewBox="0 0 300 100" className="w-full h-full">
            {/* Grid */}
            {[20, 40, 60, 80].map((y) => (
              <line
                key={y}
                x1="20"
                y1={y}
                x2="280"
                y2={y}
                stroke="rgba(0,0,0,0.1)"
                strokeWidth="0.5"
              />
            ))}

            {/* Growth curve */}
            <motion.path
              d="M 20 80 Q 70 60 120 40 T 220 10"
              stroke="#22c55e"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.6, duration: 3 }}
            />

            {/* Fill under curve */}
            <motion.path
              d="M 20 80 Q 70 60 120 40 T 220 10 L 220 90 L 20 90 Z"
              fill="#22c55e"
              opacity="0.1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.6, duration: 3 }}
            />
          </svg>

          {/* Trending icon */}
          <motion.div
            className="absolute top-4 right-4 text-green-600"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <TrendingUp size={24} />
          </motion.div>
        </motion.div>

        {/* Floating keywords */}
        <div className="flex flex-wrap gap-4 justify-center max-w-sm">
          {keywords.map((keyword, i) => (
            <motion.div
              key={keyword}
              className="bg-gradient-to-br from-blue-400 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.15, duration: 0.6 }}
              animate_={{ y: [0, -5, 0] }}
              transition_={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
            >
              {keyword}
            </motion.div>
          ))}
        </div>

        {/* Bottom message */}
        <motion.p
          className="text-slate-600 text-sm text-center max-w-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          Millions actively seek guidance and emotional support. Meaningful self-improvement creates lasting user relationships.
        </motion.p>
      </div>
    </Slide>
  );
}
