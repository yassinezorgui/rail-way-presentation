import { motion } from 'framer-motion';
import { staggerContainerVariants, textRevealVariants } from '../utils/animations';

export default function AnimatedText({
  text,
  variant = 'h1',
  stagger = true,
  delay = 0,
  className = '',
}) {
  const variants = {
    h1: 'text-5xl font-bold leading-tight',
    h2: 'text-4xl font-bold',
    h3: 'text-3xl font-bold',
    body: 'text-lg leading-relaxed',
    small: 'text-sm opacity-80',
  };

  if (!stagger) {
    return (
      <motion.div
        className={`${variants[variant]} ${className}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
      >
        {text}
      </motion.div>
    );
  }

  const words = text.split(' ');

  return (
    <motion.div
      className={`${variants[variant]} ${className}`}
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={textRevealVariants}
          custom={i}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
