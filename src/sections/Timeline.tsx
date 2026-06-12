import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { content } from '../data/content';

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={containerRef} id="section-timeline" className="py-24 px-4 bg-white relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-slate-800 mb-4">Nossa História</h2>
          <div className="w-16 h-1 bg-rose-300 mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-rose-200 origin-top"
            style={{ scaleY: scrollYProgress }}
          />

          <div className="space-y-24">
            {content.timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7 }}
                  className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-rose-500 rounded-full transform -translate-x-1.5 md:-translate-x-1/2 z-10 ring-4 ring-rose-100" />
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                    <span className="text-rose-500 font-mono text-sm tracking-widest">{item.date}</span>
                    <h3 className="text-2xl font-semibold text-slate-800 mt-2 mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    
                    <div className="mt-6 aspect-video bg-slate-100 rounded-xl overflow-hidden shadow-lg border border-slate-100 relative group">
                      <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                        {item.image === "" || item.image.includes("AQUI") ? (
                          <div className="text-center p-4">
                            <p>📸 Espaço para Foto</p>
                            <p className="text-xs mt-1 font-mono">{item.image}</p>
                          </div>
                        ) : (
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
