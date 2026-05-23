import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { slideBackgrounds } from '../utils/colors';

export default function Slide9Closing() {
  return (
    <Slide backgroundClass={slideBackgrounds.closing}>
      <div className="flex flex-col items-center justify-center h-full gap-12 p-6">
        {/* Logo / Brand Mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <svg viewBox="0 0 200 200" width="140" height="140" className="mx-auto">
            {/* Rail Way logo concept - rails forming into a circle */}
            <motion.path
              d="M 30 100 Q 100 60 170 100"
              stroke="white"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.2, duration: 1.5 }}
            />
            <motion.path
              d="M 30 100 Q 100 140 170 100"
              stroke="white"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.4, duration: 1.5 }}
            />
            <motion.circle
              cx="100"
              cy="100"
              r="30"
              fill="none"
              stroke="white"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            />
          </svg>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          className="text-5xl font-bold text-white tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Rail Way
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-2xl text-white/90 font-light text-center max-w-xs italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          "We do it because we care."
        </motion.p>

        {/* Bottom accent */}
        <motion.div
          className="flex gap-1 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-1 w-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{
                duration: 1.5,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
        </motion.div>
      </div>
    </Slide>
  );
}
