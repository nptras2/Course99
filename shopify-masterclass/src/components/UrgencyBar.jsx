import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function UrgencyBar() {
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) return 15 * 60; // Auto reset to 15 mins
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="bg-[#1f2619] text-white py-3 px-4 md:px-8 w-full z-50 sticky top-0 border-b border-[#3a472f]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
        {/* Left side: Alert */}
        <div className="flex items-center gap-3">
          <div className="bg-red-600/20 text-red-500 rounded-full w-8 h-8 flex items-center justify-center border border-red-500/30">
            <span className="animate-pulse">🔥</span>
          </div>
          <div>
            <p className="font-bold text-lg leading-tight">Only 27 Seats Left</p>
            <p className="text-xs text-brand-primary hidden md:block opacity-80 uppercase tracking-wider">
              BATCH FILLING FAST &mdash; INSTANT ACCESS
            </p>
          </div>
        </div>

        {/* Right side: Timer */}
        <div className="flex items-center gap-4 bg-black/30 px-4 py-1.5 rounded-lg border border-white/5">
          <div className="flex items-center gap-1.5 font-mono text-xl md:text-2xl font-bold text-brand-primary tracking-wider">
            <span>{mins.toString().padStart(2, '0')}</span>
            <span className="opacity-50 text-white animate-pulse">:</span>
            <span>{secs.toString().padStart(2, '0')}</span>
          </div>
          <div className="text-xs font-semibold tracking-wider text-white/70 uppercase">
            <span className="block leading-none">Min</span>
            <span className="block leading-none hidden md:block">Sec</span>
          </div>
          <a href="#payment" className="bg-white/10 hover:bg-white/20 transition-colors px-3 py-1 text-xs font-bold rounded text-white uppercase tracking-wider ml-2">
            Offer Ends
          </a>
        </div>
      </div>
    </div>
  );
}
