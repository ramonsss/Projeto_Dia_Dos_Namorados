import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { content } from '../data/content';

export default function Reasons() {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  const [revealedCount, setRevealedCount] = useState(0);

  const toggleFlip = (index: number) => {
    setFlippedCards((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
        if (!prev.has(index)) {
          setRevealedCount((c) => c + 1);
        }
      }
      return next;
    });
  };

  const colors = [
    'from-rose-400 to-pink-500',
    'from-pink-400 to-fuchsia-500',
    'from-fuchsia-400 to-purple-500',
    'from-purple-400 to-violet-500',
    'from-violet-400 to-indigo-500',
    'from-rose-500 to-red-500',
    'from-pink-500 to-rose-600',
    'from-amber-400 to-rose-500',
    'from-rose-400 to-orange-400',
    'from-teal-400 to-rose-400',
  ];

  return (
    <section id="section-reasons" className="py-24 px-4 bg-white border-t border-rose-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Heart className="w-12 h-12 mx-auto text-rose-400 mb-4 fill-rose-400" />
          <h2 className="text-4xl font-serif text-slate-800 mb-4">
            Motivos Para Te Amar
          </h2>
          <p className="text-slate-600 mb-2">
            Clique nos cards para revelar cada motivo ❤️
          </p>
          <p className="text-sm text-rose-400 font-mono">
            {revealedCount} de {content.reasons.length} revelados
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {content.reasons.map((reason, i) => {
            const isFlipped = flippedCards.has(i);
            const colorClass = colors[i % colors.length];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flip-card cursor-pointer"
                onClick={() => toggleFlip(i)}
              >
                <div className={`flip-card-inner ${isFlipped ? 'flipped' : ''} relative w-full h-0 pb-[120%]`}>
                  {/* Front */}
                  <div className={`flip-card-front absolute inset-0 rounded-2xl bg-gradient-to-br ${colorClass} flex flex-col items-center justify-center p-4 shadow-lg hover:shadow-xl transition-shadow`}>
                    <span className="text-4xl md:text-5xl font-bold text-white/90 mb-2">
                      {i + 1}
                    </span>
                    <Heart className="w-6 h-6 text-white/70 fill-white/70" />
                    <p className="text-xs text-white/60 mt-2 font-medium">Toque para ver</p>
                  </div>

                  {/* Back */}
                  <div className="flip-card-back absolute inset-0 rounded-2xl bg-white border-2 border-rose-200 flex items-center justify-center p-4 shadow-lg">
                    <p className="text-sm md:text-base text-slate-700 text-center font-medium leading-snug">
                      {reason}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {revealedCount === content.reasons.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-12"
          >
            <p className="text-2xl font-serif text-rose-500 italic">
              E existem infinitos mais... 💕
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
