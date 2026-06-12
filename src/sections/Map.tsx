import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { content } from '../data/content';

export default function Map() {
  return (
    <section id="section-map" className="py-24 px-4 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-slate-800 mb-4">Nosso Mapa</h2>
          <p className="text-slate-600">Os lugares que marcam nossa história.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-start p-6 bg-rose-50/50 rounded-2xl border border-rose-100 hover:bg-rose-100/50 transition-colors"
            >
              <div className="p-3 bg-rose-200 rounded-full text-rose-600 mr-4 shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800">{loc.name}</h3>
                <p className="text-slate-600 mt-1">{loc.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
