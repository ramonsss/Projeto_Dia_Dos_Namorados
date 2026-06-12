import { motion } from 'framer-motion';
import { content } from '../data/content';
import { GlassWater, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';

export default function Invitation() {
  const { invitation } = content;

  return (
    <section className="py-32 px-4 bg-rose-50 flex items-center justify-center relative overflow-hidden" style={{ backgroundImage: 'radial-gradient(circle at center, #ffe4e6 0%, #fff1f2 100%)' }}>
      
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0C50 0 100 50 100 100L0 100Z\' fill=\'%23f43f5e\'/%3E%3C/svg%3E")' }} />
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20 pointer-events-none transform rotate-180" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0C50 0 100 50 100 100L0 100Z\' fill=\'%23f43f5e\'/%3E%3C/svg%3E")' }} />

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-2xl w-full bg-white p-8 md:p-16 rounded-sm shadow-2xl border-4 border-double border-rose-200 relative"
      >
        <div className="text-center mb-12">
          <Sparkles className="w-8 h-8 text-rose-400 mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-serif text-slate-800 tracking-wide text-rose-500 mb-4">{invitation.title}</h2>
          <p className="text-slate-500 italic font-serif text-lg">{invitation.description}</p>
        </div>

        <div className="space-y-10 text-center">
          
          <div className="flex flex-col items-center">
            <GlassWater className="text-rose-400 w-8 h-8 mb-2" />
            <h3 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-2">{invitation.eventLabel}</h3>
            <p className="text-2xl font-serif text-slate-800">{invitation.eventName}</p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="flex flex-col items-center">
              <Calendar className="text-rose-400 w-6 h-6 mb-2" />
              <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-1">{invitation.dateLabel}</h3>
              <p className="text-lg font-medium text-slate-700">{invitation.dateValue}</p>
            </div>

            <div className="flex flex-col items-center">
              <Clock className="text-rose-400 w-6 h-6 mb-2" />
              <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-1">{invitation.timeLabel}</h3>
              <p className="text-lg font-medium text-slate-700">{invitation.timeValue}</p>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <MapPin className="text-rose-400 w-6 h-6 mb-2" />
            <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-1">{invitation.locationLabel}</h3>
            <p className="text-xl font-serif text-slate-800">{invitation.locationName}</p>
            <p className="text-slate-500 mt-1 max-w-sm">{invitation.locationAddress}</p>
          </div>

        </div>

        <div className="mt-16 text-center border-t border-rose-100 pt-8">
          <p className="text-slate-600 font-serif italic whitespace-pre-line">{invitation.rsvpMessage}</p>
        </div>

      </motion.div>
    </section>
  );
}
