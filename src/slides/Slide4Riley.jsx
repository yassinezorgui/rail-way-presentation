import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { slideBackgrounds } from '../utils/colors';

export default function Slide4Riley() {
  const waveformBars = Array.from({ length: 16 }, (_, i) => i);

  return (
    <Slide backgroundClass={slideBackgrounds.riley}>
      <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Meet Riley</h1>
          <p className="text-white/80 text-sm">Your AI Companion</p>
        </motion.div>

        {/* Animated Waveform with Blob */}
        <motion.div
          className="relative w-48 h-48 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {/* Breathing blob background */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ opacity: 0.3 }}
          />

          {/* Waveform bars */}
          <div className="flex items-center justify-center gap-1 relative z-10 h-24 bg-white/5 rounded-full px-8">
            {waveformBars.map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full"
                animate={{
                  height: ['30%', '100%', '30%'],
                }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.05,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Subtitle and details */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-white font-semibold text-lg mb-2">Courageous</p>
          <p className="text-white/70 text-sm max-w-xs">
            Growth requires courage. Courage to reflect, change, and understand yourself honestly.
          </p>
        </motion.div>

        {/* Floating question */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <p className="text-white text-center italic">
            "How are you really feeling today?"
          </p>
        </motion.div>
      </div>
    </Slide>
  );
}
