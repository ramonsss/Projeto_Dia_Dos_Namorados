import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Music, Disc3, Play, Pause } from 'lucide-react';
import { content } from '../data/content';

function EqualizerBar({ delay, isPlaying }: { delay: number; isPlaying: boolean }) {
  return (
    <motion.div
      className="w-[3px] bg-green-400 rounded-full"
      animate={{ height: isPlaying ? ['4px', '18px', '8px', '22px', '4px'] : '4px' }}
      transition={{
        duration: 1.2,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    />
  );
}

export default function Playlist() {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handlePlay = (index: number, fileUrl?: string) => {
    if (!fileUrl) return;

    if (playingIndex === index) {
      if (audioRef.current?.paused) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current?.pause();
        setPlayingIndex(null);
      }
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const newAudio = new Audio(fileUrl);
    newAudio.play().catch(() => {});
    
    newAudio.onended = () => {
      setPlayingIndex(null);
    };

    audioRef.current = newAudio;
    setPlayingIndex(index);
  };

  return (
    <section id="section-playlist" className="py-24 px-4 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Music className="w-12 h-12 mx-auto text-green-400 mb-4" />
          <h2 className="text-4xl font-serif text-white mb-4">
            Nossas Músicas
          </h2>
          <p className="text-slate-400">
            A trilha sonora do nosso amor 🎵
          </p>
        </div>

        <div className="space-y-3">
          {content.playlist.map((song, i) => {
            const isPlaying = playingIndex === i;
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handlePlay(i, (song as any).file)}
                className={`group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 border cursor-pointer ${
                  isPlaying 
                    ? 'bg-white/10 border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.15)]' 
                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                }`}
              >
                {/* Número / Play */}
                <div className="w-10 h-10 flex items-center justify-center shrink-0">
                  {!isPlaying && (
                    <span className="text-slate-500 group-hover:hidden font-mono text-sm">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  )}
                  {isPlaying ? (
                    <Pause className="text-green-400 w-5 h-5 fill-green-400" />
                  ) : (
                    <Play className="text-white w-4 h-4 fill-white hidden group-hover:block" />
                  )}
                </div>

                {/* Album art placeholder */}
                <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-purple-600 rounded-lg flex items-center justify-center shrink-0 shadow-lg group-hover:shadow-rose-500/20">
                  <Disc3 
                    className={`w-6 h-6 text-white/80 ${isPlaying ? 'animate-spin' : 'group-hover:animate-spin'}`} 
                    style={{ animationDuration: '3s' }} 
                  />
                </div>

                {/* Song info */}
                <div className="flex-1 min-w-0">
                  <h3 className={`font-medium truncate ${isPlaying ? 'text-green-400' : 'text-white'}`}>
                    {song.title}
                  </h3>
                  <p className="text-slate-400 text-sm truncate">
                    {song.artist}
                  </p>
                </div>

                {/* Why */}
                <p className="hidden md:block text-slate-500 text-sm italic max-w-[200px] lg:max-w-[300px] truncate">
                  {song.why}
                </p>

                {/* Equalizer */}
                <div className={`flex items-end gap-[2px] h-6 transition-opacity ${isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}>
                  <EqualizerBar delay={0} isPlaying={isPlaying} />
                  <EqualizerBar delay={0.2} isPlaying={isPlaying} />
                  <EqualizerBar delay={0.4} isPlaying={isPlaying} />
                  <EqualizerBar delay={0.1} isPlaying={isPlaying} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 text-sm italic">
            "A música é a linguagem que não precisa de tradução" 🎶
          </p>
        </motion.div>
      </div>
    </section>
  );
}
