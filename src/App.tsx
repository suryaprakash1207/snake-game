import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { motion } from 'motion/react';
import { Layout, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Decor */}
      <div className="atmosphere" />
      <div className="scanline" />
      
      {/* Header Area */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-6xl mb-12 flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center neon-border-cyan">
            <Terminal size={24} className="text-cyan-400" />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-white uppercase italic font-digital glitch-text-heavy">
              SNAKE & SYNTH
            </h1>
            <p className="text-[12px] font-digital text-cyan-400 uppercase tracking-[0.4em] glitch-text-heavy">
              NEURAL NETWORK TERMINAL V2.0
            </p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8 text-[10px] font-mono text-white/30 tracking-widest uppercase">
          <div className="flex flex-col items-end">
            <span className="text-cyan-400/60 transition-all hover:text-cyan-400 cursor-default">System: Online</span>
            <span>Link: Established</span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex flex-col items-end">
            <span className="text-magenta-400/60 transition-all hover:text-magenta-400 cursor-default">Audio: Streaming</span>
            <span>Bitrate: 320kbps</span>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="w-full max-w-6xl flex flex-col items-center gap-12">
        {/* Music Player Section */}
        <section className="w-full flex justify-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="w-full max-w-lg"
          >
            <MusicPlayer />
          </motion.div>
        </section>

        {/* Snake Game Section */}
        <section className="w-full flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full flex justify-center"
          >
            <SnakeGame />
          </motion.div>
        </section>
      </main>

      {/* Footer Decoration */}
      <footer className="w-full max-w-6xl mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">
        <span>© 2026 Neon Syndicate Systems</span>
        <div className="flex gap-4">
          <span className="hover:text-cyan-400 cursor-help transition-colors">Documentation</span>
          <span className="hover:text-magenta-400 cursor-help transition-colors">Source Code</span>
          <span className="hover:text-lime-400 cursor-help transition-colors">Support</span>
        </div>
      </footer>
    </div>
  );
}
