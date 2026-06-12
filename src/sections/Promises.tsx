import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, Send, X } from 'lucide-react';
import { content } from '../data/content';

const POST_IT_COLORS = [
  'bg-yellow-100 border-yellow-200',
  'bg-pink-100 border-pink-200',
  'bg-blue-100 border-blue-200',
  'bg-green-100 border-green-200',
  'bg-purple-100 border-purple-200',
  'bg-orange-100 border-orange-200',
  'bg-rose-100 border-rose-200',
  'bg-amber-100 border-amber-200',
];

const ROTATIONS = [-3, 2, -1, 3, -2, 1, -3, 2, 1, -1];

export default function Promises() {
  const [userPromises, setUserPromises] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('love-promises');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showInput, setShowInput] = useState(false);
  const [newPromise, setNewPromise] = useState('');

  const allPromises = [...content.promises, ...userPromises];

  const addPromise = () => {
    if (!newPromise.trim()) return;
    const updated = [...userPromises, newPromise.trim()];
    setUserPromises(updated);
    localStorage.setItem('love-promises', JSON.stringify(updated));
    setNewPromise('');
    setShowInput(false);
  };

  return (
    <section id="section-promises" className="py-24 px-4 bg-gradient-to-b from-amber-50 to-rose-50 border-t border-rose-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Star className="w-12 h-12 mx-auto text-amber-400 mb-4 fill-amber-400" />
          <h2 className="text-4xl font-serif text-slate-800 mb-4">
            Promessas Para o Futuro
          </h2>
          <p className="text-slate-600">
            Nossas promessas, escritas no coração ✨
          </p>
        </div>

        {/* Post-its grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {allPromises.map((promise, i) => {
            const colorClass = POST_IT_COLORS[i % POST_IT_COLORS.length];
            const rotation = ROTATIONS[i % ROTATIONS.length];
            const isUserPromise = i >= content.promises.length;

            return (
              <motion.div
                key={`${i}-${promise}`}
                initial={{ opacity: 0, y: 40, rotate: rotation * 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: rotation }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                className={`post-it relative p-6 pt-8 rounded-lg border-2 ${colorClass} cursor-default transition-shadow hover:shadow-xl min-h-[140px] flex items-center`}
              >
                {isUserPromise && (
                  <span className="absolute top-2 right-3 text-xs text-rose-400 font-medium">
                    💕 dela
                  </span>
                )}
                <p className="text-slate-700 text-sm md:text-base leading-relaxed text-center w-full font-medium">
                  {promise}
                </p>
              </motion.div>
            );
          })}

          {/* Add button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowInput(true)}
            className="relative p-6 rounded-lg border-2 border-dashed border-rose-300 cursor-pointer flex flex-col items-center justify-center min-h-[140px] bg-white/50 hover:bg-rose-50 transition-colors group"
          >
            <Plus className="w-10 h-10 text-rose-300 group-hover:text-rose-500 transition-colors mb-2" />
            <p className="text-rose-400 text-sm font-medium">Adicionar promessa</p>
          </motion.div>
        </div>

        {/* Input modal */}
        <AnimatePresence>
          {showInput && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
              onClick={() => setShowInput(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-serif text-slate-800">Nova Promessa</h3>
                  <button
                    onClick={() => setShowInput(false)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X size={20} />
                  </button>
                </div>

                <textarea
                  value={newPromise}
                  onChange={(e) => setNewPromise(e.target.value)}
                  placeholder="Eu prometo que..."
                  className="w-full min-h-[120px] rounded-xl border-2 border-rose-200 p-4 resize-none focus:outline-none focus:border-rose-400 text-slate-700"
                  autoFocus
                />

                <button
                  onClick={addPromise}
                  disabled={!newPromise.trim()}
                  className={`mt-4 w-full py-3 rounded-full font-medium flex items-center justify-center gap-2 transition-all ${
                    newPromise.trim()
                      ? 'bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-200'
                      : 'bg-rose-200 text-rose-400 cursor-not-allowed'
                  }`}
                >
                  <Send size={18} />
                  Guardar promessa
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
