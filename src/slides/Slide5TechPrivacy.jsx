import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { slideBackgrounds } from '../utils/colors';
import { Database, Brain, Shield, Zap } from 'lucide-react';

export default function Slide5TechPrivacy() {
  const dataFlowItems = [
    { icon: Database, label: 'Data', delay: 0 },
    { icon: Zap, label: 'Process', delay: 0.3 },
    { icon: Brain, label: 'AI', delay: 0.6 },
    { icon: Shield, label: 'Privacy', delay: 0.9 },
  ];

  return (
    <Slide backgroundClass={slideBackgrounds.tech}>
      <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Technology & Privacy</h1>
          <p className="text-white/80">Advanced yet ethical</p>
        </motion.div>

        {/* Data Flow */}
        <div className="flex items-center justify-center gap-4 flex-wrap max-w-md">
          {dataFlowItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: item.delay, duration: 0.6 }}
              >
                <div className="bg-white/20 backdrop-blur-md rounded-full p-4 mb-2 border border-white/30">
                  <Icon size={32} className="text-white" />
                </div>
                <p className="text-white/80 text-sm font-medium">{item.label}</p>

                {/* Arrow */}
                {i < dataFlowItems.length - 1 && (
                  <motion.div
                    className="text-white/40 mt-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, delay: item.delay + 0.5, repeat: Infinity }}
                  >
                    ↓
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Key message */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-2xl px-6 py-6 border border-white/20 max-w-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <p className="text-white font-bold text-center mb-3 text-lg">
            No identity. Only patterns.
          </p>
          <p className="text-white/70 text-sm text-center">
            We deeply understand behavioral patterns and emotional states without knowing who you are in real life.
          </p>
        </motion.div>

        {/* Bottom message */}
        <motion.p
          className="text-white/60 text-xs text-center max-w-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
        >
          Trust is not a feature. It is infrastructure.
        </motion.p>
      </div>
    </Slide>
  );
}
