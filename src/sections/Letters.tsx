import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, X } from 'lucide-react';
import { content } from '../data/content';

export default function Letters() {
  const [selectedLetter, setSelectedLetter] = useState<number | null>(null);

  return (
    <section id="section-letters" className="py-24 px-4 bg-rose-50 border-t border-rose-100">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-slate-800 mb-4">Cartas para Você</h2>
          <p className="text-slate-600">Pequenas mensagens do coração.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.letters.map((letter, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedLetter(i)}
              className="bg-white p-8 rounded-xl shadow-md cursor-pointer border border-rose-100 flex flex-col items-center justify-center text-center group"
            >
              <Mail className="w-12 h-12 text-rose-300 group-hover:text-rose-500 transition-colors mb-4" />
              <h3 className="font-serif text-lg text-slate-700">{letter.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedLetter !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedLetter(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50, rotateX: -20 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              className="bg-[#fdfbf7] w-full max-w-lg p-8 md:p-12 rounded-lg shadow-2xl relative"
              onClick={e => e.stopPropagation()}
              style={{
                backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")'
              }}
            >
              <button 
                onClick={() => setSelectedLetter(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
              >
                <X size={24} />
              </button>
              
              <h3 className="text-2xl font-serif text-slate-800 mb-6 border-b border-rose-200 pb-4">
                {content.letters[selectedLetter].title}
              </h3>
              
              <p className="text-slate-700 font-serif leading-loose whitespace-pre-wrap italic">
                {content.letters[selectedLetter].content}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
