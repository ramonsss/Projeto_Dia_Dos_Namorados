import { motion } from 'framer-motion';
import { content } from '../data/content';

export default function Gallery() {
  return (
    <section id="section-gallery" className="py-24 px-4 bg-rose-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-slate-800 mb-4">Galeria de Memórias</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Fragmentos de momentos perfeitos capturados no tempo.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {content.gallery.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group ${item.span}`}
            >
              <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-400 group-hover:scale-105 transition-transform duration-700">
                {item.src.includes("AQUI") ? (
                  <div className="text-center p-4">
                    <p className="text-xl mb-2">{item.type === 'video' ? '🎥' : '📸'}</p>
                    <p className="text-xs font-mono break-all">{item.src}</p>
                  </div>
                ) : item.type === 'video' ? (
                  <video src={item.src} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                ) : (
                  <img src={item.src} className="w-full h-full object-cover" alt="Memory" />
                )}
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
