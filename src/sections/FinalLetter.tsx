import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { content } from '../data/content';
import { Heart } from 'lucide-react';

export default function FinalLetter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-200px' });
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  const fullText = content.finalLetter;

  useEffect(() => {
    if (!isInView) return;

    let currentIndex = 0;
    const words = fullText.split(' ');

    const interval = setInterval(() => {
      if (currentIndex < words.length) {
        setDisplayedText(words.slice(0, currentIndex + 1).join(' '));
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
      }
    }, 80); // Word by word, ~80ms per word

    return () => clearInterval(interval);
  }, [isInView, fullText]);

  return (
    <section
      id="section-final"
      className="py-32 px-4 bg-slate-900 text-center relative overflow-hidden flex flex-col items-center justify-center min-h-screen"
    >
      {/* Starry background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900 pointer-events-none" />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-3xl mx-auto relative z-10 px-4"
      >
        <Heart className="w-16 h-16 mx-auto text-rose-500 fill-rose-500 mb-12 animate-pulse" />

        <div className="min-h-[300px]">
          <p className="text-xl md:text-3xl text-slate-300 font-serif leading-relaxed italic mb-12 text-justify">
            <span className="text-rose-500 font-serif text-6xl leading-none block md:inline md:float-left pt-2 md:pr-4">
              "
            </span>
            {displayedText}
            {!isComplete && (
              <span className="animate-cursor text-rose-400 ml-1 text-3xl font-light">|</span>
            )}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isComplete ? 1 : 0 }}
          transition={{ duration: 1 }}
          className="mt-16 pt-16 border-t border-slate-800"
        >
          <p className="text-slate-500 uppercase tracking-widest text-sm font-semibold">
            Com todo meu amor,
          </p>
          <p className="text-3xl font-serif text-rose-400 mt-4 italic">Ramon</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
