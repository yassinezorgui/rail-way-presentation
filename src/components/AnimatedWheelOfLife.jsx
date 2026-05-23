import { motion } from 'framer-motion';

const aspects = [
  { name: 'Health', angle: 0, color: '#22c55e' },
  { name: 'Career', angle: 45, color: '#3b82f6' },
  { name: 'Finance', angle: 90, color: '#f59e0b' },
  { name: 'Relationships', angle: 135, color: '#ec4899' },
  { name: 'Recreation', angle: 180, color: '#8b5cf6' },
  { name: 'Growth', angle: 225, color: '#06b6d4' },
  { name: 'Family', angle: 270, color: '#ef4444' },
  { name: 'Purpose', angle: 315, color: '#14b8a6' },
];

export default function AnimatedWheelOfLife({ score = 6, animated = true }) {
  const radius = 80;
  const center = 120;

  return (
    <motion.svg
      viewBox="0 0 240 240"
      width="240"
      height="240"
      className="mx-auto"
      animate={animated ? { rotate: 360 } : {}}
      transition={animated ? { duration: 20, repeat: Infinity, ease: 'linear' } : {}}
    >
      {/* Background circles */}
      {[1, 2, 3, 4, 5].map((i) => (
        <circle
          key={`circle-${i}`}
          cx={center}
          cy={center}
          r={radius * (i / 5)}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity={0.2}
          className="text-white"
        />
      ))}

      {/* Score fill */}
      <defs>
        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>

      <motion.circle
        cx={center}
        cy={center}
        r={radius * (score / 10)}
        fill="url(#scoreGradient)"
        opacity={0.3}
        animate={animated ? { r: radius * (score / 10) } : {}}
        transition={{ duration: 1 }}
      />

      {/* Aspect lines and labels */}
      {aspects.map((aspect, idx) => {
        const rad = (aspect.angle * Math.PI) / 180;
        const x1 = center + radius * Math.cos(rad);
        const y1 = center + radius * Math.sin(rad);
        const labelX = center + (radius + 30) * Math.cos(rad);
        const labelY = center + (radius + 30) * Math.sin(rad);

        return (
          <motion.g key={aspect.name}>
            <line
              x1={center}
              y1={center}
              x2={x1}
              y2={y1}
              stroke={aspect.color}
              strokeWidth="1.5"
              opacity={0.6}
            />
            <motion.circle
              cx={x1}
              cy={y1}
              r="4"
              fill={aspect.color}
              animate={animated ? { r: [4, 6, 4] } : {}}
              transition={{ duration: 2, delay: idx * 0.1, repeat: Infinity }}
            />
            <text
              x={labelX}
              y={labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize="10"
              fontWeight="600"
              opacity={0.8}
            >
              {aspect.name}
            </text>
          </motion.g>
        );
      })}
    </motion.svg>
  );
}
