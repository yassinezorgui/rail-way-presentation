import { motion } from 'framer-motion';
import { Mail, Bell, MessageCircle } from 'lucide-react';

const particles = [
  { id: 0, icon: Mail, delay: 0 },
  { id: 1, icon: Bell, delay: 0.2 },
  { id: 2, icon: MessageCircle, delay: 0.4 },
  { id: 3, icon: Mail, delay: 0.6 },
  { id: 4, icon: Bell, delay: 0.8 },
  { id: 5, icon: MessageCircle, delay: 1 },
];

export default function ParticleEffect() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => {
        const Icon = particle.icon;
        const randomX = Math.random() * 100;

        return (
          <motion.div
            key={particle.id}
            className="absolute text-red-400/60"
            initial={{
              x: `${randomX}%`,
              y: -40,
              opacity: 1,
            }}
            animate={{
              y: window.innerHeight + 40,
              opacity: 0,
              rotate: 360,
            }}
            transition={{
              duration: 6,
              delay: particle.delay,
              ease: 'easeIn',
              repeat: Infinity,
            }}
          >
            <Icon size={32} />
          </motion.div>
        );
      })}
    </div>
  );
}
