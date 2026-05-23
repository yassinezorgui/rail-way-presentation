import { motion } from 'framer-motion';
import { slideInVariants } from '../utils/animations';

export default function Slide({
  children,
  className = '',
  backgroundClass = 'bg-white',
  slideVariants = slideInVariants,
}) {
  return (
    <motion.div
      className={`slide-content ${backgroundClass} ${className}`}
      variants={slideVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}
