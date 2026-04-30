/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] overflow-hidden flex flex-col items-center justify-center relative font-sans selection:bg-pink-500/30">
      {/* Background neon grid effect */}
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #111 1px, transparent 1px),
            linear-gradient(to bottom, #111 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
        }}
      />
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-pink-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <main className="relative z-10 w-full max-w-5xl px-4 py-8 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16 lg:pt-16 h-screen overflow-y-auto">
        <div className="flex-1 w-full flex justify-center items-center">
          <SnakeGame />
        </div>
        
        <div className="w-full lg:w-96 flex flex-col items-center justify-center pt-4 lg:pt-12 shrink-0">
          <div className="mb-8 text-center lg:text-left w-full pl-4 border-l-2 border-pink-500/50 hidden lg:block">
            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 tracking-tighter uppercase drop-shadow-[0_0_10px_rgba(236,72,153,0.3)]">
              Cyber Arcade
            </h1>
            <p className="text-gray-400 font-mono text-xs uppercase tracking-[0.2em] mt-1">
              Sector 7G
            </p>
          </div>
          
          <MusicPlayer className="w-full" />
        </div>
      </main>
    </div>
  );
}
