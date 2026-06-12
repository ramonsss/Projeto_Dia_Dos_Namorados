import { useState, useRef, useEffect } from 'react';
import { Music, VolumeX } from 'lucide-react';
import Splash from './sections/Splash';
import Timeline from './sections/Timeline';
import Gallery from './sections/Gallery';
import Letters from './sections/Letters';
import Reasons from './sections/Reasons';
import CodeOfLove from './sections/CodeOfLove';
import Playlist from './sections/Playlist';
import TimeCapsule from './sections/TimeCapsule';
import Quiz from './sections/Quiz';
import Promises from './sections/Promises';
import Map from './sections/Map';
import FinalLetter from './sections/FinalLetter';
import WeddingInvitation from "./sections/WeddingInvitation";
import SectionNav from './components/SectionNav';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // You'll need to provide the song here in public folder
    audioRef.current = new Audio('/sure-thing.mp3');
    audioRef.current.loop = true;
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative min-h-screen bg-rose-50 overflow-x-hidden">
      {/* Section Navigation */}
      <SectionNav />

      {/* Music Control */}
      <button 
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 p-4 bg-white/80 backdrop-blur-md rounded-full shadow-lg text-rose-500 hover:bg-rose-50 transition-all border border-rose-100 hover:shadow-xl hover:scale-110"
      >
        {isPlaying ? <Music size={24} /> : <VolumeX size={24} />}
      </button>

      <Splash />
      <Timeline />
      <Gallery />
      <Map />
      <Letters />
      <Reasons />
      <CodeOfLove />
      <Playlist />
      <TimeCapsule />
      <Quiz />
      <Promises />
      <FinalLetter />
      <WeddingInvitation />
    </div>
  );
}

export default App;
