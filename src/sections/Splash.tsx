import { motion } from 'framer-motion';
import { content } from '../data/content';
import { Heart, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

function FloatingHeart({ delay, duration, size, startX }: { delay: number; duration: number; size: number; startX: number }) {
  return (
    <motion.div
      className="absolute text-rose-200/40 pointer-events-none"
      initial={{ y: '110vh', x: `${startX}vw`, opacity: 0, rotate: 0 }}
      animate={{
        y: '-10vh',
        opacity: [0, 0.7, 0.7, 0],
        rotate: [0, 15, -15, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: 'linear',
      }}
    >
      <Heart size={size} className="fill-rose-200/40" />
    </motion.div>
  );
}

export default function Splash() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const hearts = [
    { delay: 0, duration: 14, size: 24, startX: 10 },
    { delay: 2, duration: 18, size: 32, startX: 25 },
    { delay: 4, duration: 16, size: 20, startX: 45 },
    { delay: 1, duration: 20, size: 28, startX: 60 },
    { delay: 3, duration: 15, size: 36, startX: 75 },
    { delay: 5, duration: 17, size: 22, startX: 88 },
    { delay: 6, duration: 19, size: 26, startX: 35 },
    { delay: 7, duration: 13, size: 30, startX: 55 },
  ];

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="section-splash"
      className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden animate-gradient"
      style={{
        background: 'linear-gradient(-45deg, #fff1f2, #fecdd3, #ffe4e6, #fff1f2)',
        backgroundSize: '300% 300%',
      }}
    >
      {/* Floating hearts — SSR-safe, no window usage in render */}
      {hearts.map((h, i) => (
        <FloatingHeart key={i} {...h} />
      ))}

      {/* Glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-rose-300/10 blur-[120px] pointer-events-none" />

      {showContent && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="text-center z-10 px-4"
        >
          {/* Pulsing heart */}
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <Heart className="text-rose-500 w-20 h-20 fill-rose-500 drop-shadow-lg" />
              <div className="absolute inset-0 animate-glow rounded-full" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-slate-800 mb-4 tracking-tight"
          >
            Para a mulher <br />da minha vida,
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-4xl md:text-6xl text-rose-500 font-serif italic mb-8 drop-shadow-sm"
          >
            {content.girlfriendName}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-lg md:text-xl text-slate-600 max-w-lg mx-auto px-4 font-light mb-12"
          >
            Uma jornada através do nosso tempo, nossas memórias e nosso amor.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            onClick={scrollToContent}
            className="group px-8 py-4 bg-rose-500 text-white rounded-full font-medium text-lg hover:bg-rose-600 transition-all duration-300 shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 hover:-translate-y-1"
          >
            Começar nossa jornada
            <ChevronDown className="inline-block ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </motion.button>
        </motion.div>
      )}

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="text-rose-300 w-6 h-6" />
      </motion.div>
    </section>
  );
}
