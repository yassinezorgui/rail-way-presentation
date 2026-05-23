import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function NavigationControls({
  current,
  total,
  onNext,
  onPrev,
}) {
  return (
    <motion.div
      className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 py-4 bg-gradient-to-t from-black/60 to-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      {/* Previous Button */}
      <motion.button
        onClick={onPrev}
        disabled={current === 0}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ChevronLeft size={20} />
        <span className="text-sm hidden sm:inline">Prev</span>
      </motion.button>

      {/* Progress */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <motion.div
              key={i}
              className={`h-1 rounded-full transition-all ${
                i === current ? 'bg-white w-6' : 'bg-white/40 w-2'
              }`}
              animate={i === current ? { scale: 1.2 } : { scale: 1 }}
            />
          ))}
        </div>
        <span className="text-xs text-white/70">
          {current + 1} / {total}
        </span>
      </div>

      {/* Next Button */}
      <motion.button
        onClick={onNext}
        disabled={current === total - 1}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-sm hidden sm:inline">Next</span>
        <ChevronRight size={20} />
      </motion.button>
    </motion.div>
  );
}
