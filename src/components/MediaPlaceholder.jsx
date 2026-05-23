import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { fadeInVariants } from '../utils/animations';

export default function MediaPlaceholder({
  type = 'image',
  width = '100%',
  height = '300px',
  className = '',
  gradient = 'from-blue-400 to-purple-600',
}) {
  const aspectRatios = {
    '16:9': 'aspect-video',
    '1:1': 'aspect-square',
    '4:3': 'aspect-[4/3]',
  };

  const hasAspect = Object.keys(aspectRatios).includes(width);
  const containerClass = hasAspect ? aspectRatios[width] : '';

  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${gradient} ${containerClass} ${className}`}
      style={!hasAspect ? { width, height } : {}}
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm">
        {type === 'video' && (
          <div className="bg-white/20 backdrop-blur-md rounded-full p-4">
            <Play className="w-8 h-8 text-white fill-white" />
          </div>
        )}
        {type === 'image' && (
          <div className="text-center text-white/60">
            <div className="text-4xl mb-2">📸</div>
            <p className="text-sm">Image Placeholder</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
