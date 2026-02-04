import { useState, useRef, useEffect } from 'react';
import Globe from './ui/Globe';
import Sparkles from './ui/Sparkles';

export default function Hero() {
  const [studyStyle, setStudyStyle] = useState({});
  const studyRef = useRef(null);
  
  const handleMouseMove = (e) => {
    if (!studyRef.current) return;
    const rect = studyRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setStudyStyle({
      background: `radial-gradient(circle at ${x}px ${y}px, #1d4ed8 0%, #3b82f6 50%, #93c5fd 100%)`,
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    });
  };
  
  const handleMouseLeave = () => {
    setStudyStyle({
      background: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 50%, #60a5fa 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    });
  };
  
  return (
    <section className="relative flex-grow flex flex-col items-center justify-center pt-24 pb-12 perspective-1000 overflow-hidden text-center min-h-screen">
      {/* 3D Globe */}
      <Globe className="z-0" />
      
      {/* Sparkles */}
      <Sparkles count={100} className="z-[2]" />
      
      {/* Decorative Ambient Light */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-200/40 rounded-full blur-[120px] -z-10" />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 flex flex-col items-center w-full">
        {/* Main Title */}
        <h1 className="text-6xl md:text-9xl font-extrabold tracking-tighter mb-6 animate-fade-in-up uppercase leading-[0.9]">
          <span className="block text-slate-500 opacity-90 text-[0.8em] font-normal tracking-normal lowercase font-syne mb-[-0.2em]">
            The New
          </span>
          <span
            ref={studyRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="text-gradient strong-drop-shadow inline-block cursor-default transition-transform duration-200 ease-out"
            style={studyStyle}
          >
            Study
          </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-600 to-blue-400 inline-block rotate-[-2deg] font-normal italic">
            Flow
          </span>
        </h1>
        
        {/* Subtitle */}
        <h2 className="text-xl md:text-2xl font-light text-slate-500 mb-12 max-w-2xl mx-auto font-sans tracking-wide">
          <span className="text-slate-900 font-medium">Focus Like Never Before.</span>{' '}
          The ultimate distraction-free study companion.
        </h2>
        
        {/* Download Box */}
        <div className="perspective-1000 w-full flex justify-center">
          <div className="glass-card p-8 md:p-10 rounded-3xl w-full max-w-md floating-box transform-style-3d relative text-center border-t border-l border-white/60">
            <div className="relative z-20 flex flex-col items-center gap-5">
              <div className="flex items-center gap-3 mb-1">
                <span className="bg-blue-100 border border-blue-200 text-blue-600 text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  v1.2 Live
                </span>
              </div>
              
              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Add to Chrome
              </h3>
              <p className="text-sm text-slate-500">
                Join 10,000+ students zoning in.
              </p>
              
              <div className="flex flex-col gap-3 w-full">
                <a
                  href="StudyFlow-v1.2.zip"
                  download
                  className="w-full group relative overflow-hidden text-white bg-blue-600 hover:bg-blue-700 font-bold rounded-xl text-lg px-6 py-4 shadow-xl shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98] inline-block"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Download Extension
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </a>
                
                <a
                  href="https://whyith699-netizen.github.io/StudyFlowDasboarduser/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full group relative overflow-hidden text-blue-600 bg-white border-2 border-blue-100 hover:border-blue-200 hover:bg-blue-50 font-bold rounded-xl text-lg px-6 py-4 transition-all hover:scale-[1.02] active:scale-[0.98] inline-block"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Open Web Dashboard
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </span>
                </a>
              </div>
              
              <div className="flex items-center gap-2 mt-2 opacity-60 hover:opacity-100 transition-opacity cursor-default">
                <div className="flex -space-x-3">
                  <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-slate-400 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-slate-500 border-2 border-white" />
                </div>
                <span className="text-xs text-slate-500">Trusted by students worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
