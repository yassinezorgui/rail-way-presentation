import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import AnimatedText from '../components/AnimatedText';
import ParticleEffect from '../components/ParticleEffect';
import crowdedStreet from '../assets/crowded-street.png';
import { slideBackgrounds } from '../utils/colors';

export default function Slide1Problem() {
  const words = ['Overwhelmed', 'Disconnected', 'Burnout'];

  return (
    <Slide backgroundClass={slideBackgrounds.problem}>
      {/* background photo with decorative frame */}
      <div className="absolute inset-0 z-0">
        <img
          src={crowdedStreet}
          alt="Crowded street"
          className="w-full h-full object-cover opacity-70"
        />
        {/* Large frame border effect */}
        <div className="absolute inset-0 border-[32px] border-black/40 pointer-events-none" />
        {/* Inner frame highlight */}
        <div className="absolute inset-[32px] border-[2px] border-white/10 pointer-events-none" />
      </div>

      {/* enhanced gradient for legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20 z-10 pointer-events-none" />

      <ParticleEffect />

      <div className="absolute inset-0 flex items-center justify-center p-8 z-20">
        <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-center gap-12 lg:gap-16">
          {/* Left: main text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="lg:w-1/2 text-center lg:text-left"
          >
            <h2 className="text-white/80 text-xs uppercase tracking-widest mb-6 font-semibold">
              The World Today
            </h2>
            <h1 className="text-white text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
              We rush past each other — but who asks how we're really doing?
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="text-white/90 text-lg lg:text-xl max-w-3xl mt-6 font-light"
            >
              Depression rates are rising while we keep moving faster. This isn't just statistics — these are lives, faces, and stories we've stopped listening to.
            </motion.p>
          </motion.div>

          {/* Right: keywords stack - bigger */}
          <div className="lg:w-1/2 flex flex-col items-center lg:items-center gap-8">
            {words.map((word, i) => (
              <motion.div
                key={word}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.3, duration: 0.6 }}
                className="px-6"
              >
                <span className="text-5xl lg:text-7xl font-extrabold text-red-400 drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)]">{word}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}
