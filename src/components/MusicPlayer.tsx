import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';
import { cn } from '../lib/utils';

export const AI_TRACKS = [
  { id: 1, title: 'Algorithm Alpha', artist: 'SoundHelix Synth', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Beta Sequence', artist: 'SoundHelix Synth', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Gamma Override', artist: 'SoundHelix Synth', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer({ className }: { className?: string }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = AI_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.error("Audio play blocked", err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % AI_TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + AI_TRACKS.length) % AI_TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className={cn("p-4 rounded-xl bg-black/60 border border-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.3)] backdrop-blur-md flex flex-col items-center w-full max-w-sm", className)}>
      <audio
        ref={audioRef}
        src={currentTrack.url}
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      {/* Track Info */}
      <div className="text-center mb-4 w-full">
        <div className="text-pink-400 font-mono text-xs uppercase tracking-widest mb-1 animate-pulse">Now Playing</div>
        <h3 className="text-white font-bold text-lg leading-tight truncate">{currentTrack.title}</h3>
        <p className="text-pink-300/70 text-sm">{currentTrack.artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-800 rounded-full h-1.5 mb-4 overflow-hidden shadow-[inset_0_0_5px_rgba(0,0,0,0.5)]">
        <div 
          className="h-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between w-full px-4">
        <button onClick={toggleMute} className="text-gray-400 hover:text-cyan-400 transition-colors">
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        
        <div className="flex items-center gap-4">
          <button onClick={prevTrack} className="text-white hover:text-pink-400 hover:shadow-[0_0_10px_rgba(236,72,153,0.5)] rounded-full p-1 transition-all">
            <SkipBack size={24} />
          </button>
          
          <button onClick={togglePlay} className="text-black bg-cyan-400 hover:bg-white hover:shadow-[0_0_15px_rgba(34,211,238,0.8)] rounded-full p-3 transition-all">
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          
          <button onClick={nextTrack} className="text-white hover:text-pink-400 hover:shadow-[0_0_10px_rgba(236,72,153,0.5)] rounded-full p-1 transition-all">
            <SkipForward size={24} />
          </button>
        </div>
        
        <div className="w-[18px]"></div> {/* Spacer to align controls */}
      </div>
    </div>
  );
}
