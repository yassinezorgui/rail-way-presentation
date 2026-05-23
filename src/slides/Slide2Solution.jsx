import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import AnimatedText from '../components/AnimatedText';
import AnimatedWheelOfLife from '../components/AnimatedWheelOfLife';
import { slideBackgrounds } from '../utils/colors';

export default function Slide2Solution() {
  return (
    <Slide backgroundClass={slideBackgrounds.solution}>
      <div className="flex flex-col items-center justify-center h-full gap-6 p-6">
        {/* SVG Rails converging */}
        <motion.svg
          viewBox="0 0 240 240"
          width="200"
          height="200"
          className="mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Three curved rail lines converging into a circle */}
          <motion.path
            d="M 10 60 Q 120 80 180 180"
            stroke="white"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3 }}
          />
          <motion.path
            d="M 180 60 Q 120 90 60 180"
            stroke="white"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, delay: 0.2 }}
          />
          <motion.path
            d="M 60 40 Q 120 100 120 180"
            stroke="white"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, delay: 0.4 }}
          />

          {/* Center circle where lines converge */}
          <motion.circle
            cx="120"
            cy="180"
            r="20"
            fill="none"
            stroke="white"
            strokeWidth="2"
            initial={{ r: 0 }}
            animate={{ r: 20 }}
            transition={{ delay: 2.5, duration: 0.8 }}
          />
        </motion.svg>

        {/* Text */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-white mb-2">Rail Way</h1>
          <p className="text-white/80">Guided self-awareness journey</p>
        </motion.div>

        {/* Wheel of Life */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-8"
        >
          <AnimatedWheelOfLife score={6} animated={true} />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-white/60 text-sm max-w-xs text-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.8 }}
        >
          Life is not made of one dimension. Rail Way helps users see themselves as a whole.
        </motion.p>
      </div>
    </Slide>
  );
}
