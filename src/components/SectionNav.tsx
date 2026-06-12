import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Section {
  id: string;
  label: string;
  emoji: string;
}

const sections: Section[] = [
  { id: 'section-splash', label: 'Início', emoji: '💕' },
  { id: 'section-timeline', label: 'Nossa História', emoji: '📖' },
  { id: 'section-gallery', label: 'Galeria', emoji: '📸' },
  { id: 'section-map', label: 'Nosso Mapa', emoji: '📍' },
  { id: 'section-letters', label: 'Cartas', emoji: '💌' },
  { id: 'section-reasons', label: 'Motivos', emoji: '💝' },
  { id: 'section-code', label: 'Código', emoji: '💻' },
  { id: 'section-playlist', label: 'Músicas', emoji: '🎵' },
  { id: 'section-time', label: 'Tempo', emoji: '⏳' },
  { id: 'section-quiz', label: 'Quiz', emoji: '❓' },
  { id: 'section-promises', label: 'Promessas', emoji: '✨' },
  { id: 'section-final', label: 'Carta Final', emoji: '💌' },
  { id: 'section-wedding', label: 'Convite', emoji: '💍' },
];

export default function SectionNav() {
  const [activeSection, setActiveSection] = useState('section-splash');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -40% 0px',
        threshold: 0,
      }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-2">
      {sections.map((section, i) => {
        const isActive = activeSection === section.id;
        const isHovered = hoveredIndex === i;

        return (
          <div
            key={section.id}
            className="flex items-center gap-2 group cursor-pointer"
            onClick={() => scrollTo(section.id)}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Tooltip */}
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="text-xs bg-slate-800 text-white px-3 py-1.5 rounded-full whitespace-nowrap shadow-lg"
                >
                  {section.emoji} {section.label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Dot */}
            <motion.div
              animate={{
                scale: isActive ? 1.3 : isHovered ? 1.2 : 1,
                backgroundColor: isActive ? '#f43f5e' : isHovered ? '#fda4af' : '#e2e8f0',
              }}
              className="w-3 h-3 rounded-full transition-colors shadow-sm"
            />
          </div>
        );
      })}
    </nav>
  );
}
