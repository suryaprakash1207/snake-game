import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "AI Synth Voyager",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00f7ff",
  },
  {
    id: 2,
    title: "Cyber City Lights",
    artist: "Neural Network Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00e5",
  },
  {
    id: 3,
    title: "Digital Afterglow",
    artist: "Deep Learning Waves",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#39ff14",
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-[#050505]/80 border border-white/5 p-8 rounded-3xl w-full max-w-xl">
      <div className="flex items-center gap-8 mb-8">
        <div 
          className="w-24 h-24 rounded-2xl flex items-center justify-center relative bg-cyan-950/30 border border-cyan-500/20"
        >
          <Music className="w-12 h-12 text-cyan-400 font-digital glitch-text-heavy" />
        </div>
        
        <div>
          <h2 className="text-white font-bold text-4xl mb-1 font-digital glitch-text-heavy">{track.title}</h2>
          <p className="text-white/40 text-base font-digital uppercase tracking-[0.2em] glitch-text-heavy">{track.artist}</p>
        </div>
      </div>

      <div className="space-y-3 mb-8">
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-white/20"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-2xl text-white font-digital">
          <span className="glitch-text-heavy">{formatTime(currentTime)}</span>
          <span className="glitch-text-heavy">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-12 mb-8">
        <button 
          onClick={handlePrev}
          className="text-white/40 hover:text-white transition-colors"
        >
          <SkipBack size={32} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-20 h-20 rounded-full flex items-center justify-center bg-white text-black hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
        >
          {isPlaying ? <Pause fill="black" size={32} /> : <Play fill="black" size={32} className="ml-1" />}
        </button>

        <button 
          onClick={handleNext}
          className="text-white/40 hover:text-white transition-colors"
        >
          <SkipForward size={32} />
        </button>
      </div>

      <div className="flex items-center gap-4 text-white/20">
        <Volume2 size={16} />
        <div className="flex-1 h-0.5 bg-white/5 rounded-full" />
      </div>

      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
        onEnded={handleNext}
      />
    </div>
  );
};
