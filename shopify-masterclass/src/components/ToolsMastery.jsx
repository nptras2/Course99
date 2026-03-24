import { motion } from 'framer-motion';

export default function ToolsMastery() {
  const tools = [
    { name: 'Shopify', url: 'https://cdn.simpleicons.org/shopify/96bf48', tooltip: 'Build stores easily', shadow: 'rgba(150,191,72,0.4)', trail: 'from-[#96bf48]/30' },
    { name: 'ChatGPT', url: 'https://cdn.simpleicons.org/openai/10a37f', tooltip: 'AI for content & ideas', shadow: 'rgba(16,163,127,0.4)', trail: 'from-[#10a37f]/30' },
    { name: 'Canva', url: 'https://cdn.simpleicons.org/canva/00C4CC', tooltip: 'Design like a pro in minutes', shadow: 'rgba(0,196,204,0.4)', trail: 'from-[#00C4CC]/30' },
    { name: 'Meta Ads', url: 'https://cdn.simpleicons.org/meta/0668E1', tooltip: 'Run profitable ads', shadow: 'rgba(6,104,225,0.4)', trail: 'from-[#0668E1]/30' },
    { name: 'Google Ads', url: 'https://cdn.simpleicons.org/googleads/EA4335', tooltip: 'Reach high-intent buyers', shadow: 'rgba(234,67,53,0.4)', trail: 'from-[#EA4335]/30' },
    { name: 'Claude', url: 'https://cdn.simpleicons.org/anthropic/D97757', tooltip: 'Advanced writing assistant', shadow: 'rgba(217,119,87,0.4)', trail: 'from-[#D97757]/30' },
  ];

  // Pseudo-random particle positions for the background
  const particles = Array.from({ length: 12 }).map((_, i) => ({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
  }));

  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] relative z-10 overflow-hidden isolate">
      {/* CSS For Orbit Mechanics */}
      <style>{`
        @keyframes orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes reverse-orbit { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        .animate-orbit { animation: orbit 45s linear infinite; }
        .animate-reverse-orbit { animation: reverse-orbit 45s linear infinite; }
        .orbit-container:hover .animate-orbit, 
        .orbit-container:hover .animate-reverse-orbit { animation-play-state: paused; }
      `}</style>

      {/* Extreme Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {particles.map((p, i) => (
          <motion.div
            key={`particle-${i}`}
            animate={{ y: [0, -40, 0], opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
            className="absolute w-1.5 h-1.5 bg-brand-primary rounded-full blur-sm"
            style={{ top: p.top, left: p.left }}
          />
        ))}
      </div>

      <div className="w-full">
        {/* --- DESKTOP ORBIT LAYOUT --- */}
        <div className="hidden md:flex flex-col items-center justify-center relative min-h-[750px] orbit-container w-full">
          
          {/* Static Center Text Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center w-[360px] z-20 pointer-events-none">
            <span className="text-brand-primary drop-shadow-[0_0_10px_rgba(199,211,79,0.8)] font-black tracking-widest uppercase text-xs mb-3 block">
              Master the Exact Tools I Use
            </span>
            <h2 className="text-4xl font-black text-white mb-3 tracking-wide leading-tight">
              Tools That Power Your Income
            </h2>
            <p className="text-white/50 text-sm font-medium tracking-wide">
              Learn them in under 2 hours
            </p>
          </div>

          {/* Dynamic Orbit Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full animate-orbit">
            
            {/* Soft decorative outer rings */}
            <div className="absolute inset-0 rounded-full border border-white/5" />
            <div className="absolute inset-0 rounded-full border border-brand-primary/10 scale-105" />
            <div className="absolute inset-0 rounded-full border border-brand-primary/5 scale-110" />
            
            {tools.map((tool, i) => {
              // Distribute nodes equally around the 360 degree 520px ring (Radius 260px)
              const angle = (i / tools.length) * 360;
              
              return (
                <div 
                  key={`desktop-${i}`}
                  className="absolute top-1/2 left-1/2 w-16 h-16 -ml-8 -mt-8"
                  style={{ transform: `rotate(${angle}deg) translateY(-260px)` }}
                >
                  {/* Counter-rotation block to keep icons upright flawlessly */}
                  <div className="w-full h-full animate-reverse-orbit flex items-center justify-center relative group isolate">
                    
                    {/* Glowing Trail (Tail) */}
                    <div className={`absolute top-1/2 left-1/2 -translate-y-1/2 w-32 h-[2px] bg-gradient-to-r ${tool.trail} to-transparent blur-[2px] opacity-60 -z-20`} />
                    
                    {/* Tooltip (Hover Reveal) */}
                    <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-max max-w-[220px] bg-white text-black text-xs font-bold py-2.5 px-4 rounded-xl shadow-2xl opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 pointer-events-none z-30">
                      {tool.tooltip}
                      {/* Tooltip triangle indicator */}
                      <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
                    </div>

                    {/* Icon Node Container */}
                    <div 
                      className="w-16 h-16 bg-[#111] rounded-[1.25rem] border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#1A1A1A] transition-all duration-400 cursor-pointer relative z-20"
                      style={{ boxShadow: `0 0 25px ${tool.shadow}` }}
                    >
                      <img src={tool.url} alt={tool.name} className="w-8 h-8 object-contain" />
                    </div>

                    {/* Aura Glow behind node */}
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl scale-[2] opacity-30 group-hover:opacity-70 transition-opacity duration-400 -z-10" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- MOBILE HORIZONTAL SLIDER FLOW --- */}
        <div className="md:hidden relative w-full pt-10 pb-4 overflow-hidden">
          
          {/* Mobile Header */}
          <div className="text-center mb-12 px-4 relative z-10">
            <span className="text-brand-primary drop-shadow-[0_0_10px_rgba(199,211,79,0.8)] font-black tracking-widest uppercase text-xs mb-3 block">
              Master the Exact Tools I Use
            </span>
            <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
              Tools That Power Your Income
            </h2>
            <p className="text-white/50 text-sm font-medium">
              Learn them in under 2 hours
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 pb-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative z-10">
            {tools.map((tool, i) => (
              <div key={`mobile-${i}`} className="snap-center shrink-0 w-[200px] relative group">
                <div className="bg-[#1A1A1A] border border-white/5 rounded-3xl p-6 flex flex-col items-center justify-center shadow-xl h-full isolate relative">
                  {/* Subtle node aura matching logo color */}
                  <div 
                    className="absolute inset-0 opacity-20 blur-[30px] rounded-3xl -z-10" 
                    style={{ backgroundColor: tool.shadow.replace('0.4', '1') }} 
                  />

                  {/* Icon Node Container */}
                  <div 
                    className="w-16 h-16 bg-[#111] rounded-[1.25rem] border border-white/10 shadow-lg flex items-center justify-center mb-5"
                    style={{ boxShadow: `0 0 15px ${tool.shadow}` }}
                  >
                    <img src={tool.url} alt={tool.name} className="w-8 h-8 object-contain" />
                  </div>
                  
                  <h3 className="text-white font-bold text-lg mb-2">{tool.name}</h3>
                  <p className="text-white/50 text-xs text-center font-medium leading-relaxed">{tool.tooltip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Trust Boost underneath both layouts */}
        <div className="text-center relative z-20 pb-4 md:pb-0">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-md px-6 py-3.5 rounded-full border border-white/10 shadow-xl"
          >
            <span className="text-sm font-medium text-white/80 tracking-wide">
              Used by <span className="text-white font-black drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">10,000+</span> creators & entrepreneurs
            </span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
