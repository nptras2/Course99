export default function Marquee() {
  const text = "FOLLOW THESE STEPS TO GET INSTANT ACCESS";
  
  return (
    <div className="relative flex overflow-x-hidden bg-brand-secondary text-white py-4 -rotate-2 scale-105 transform-gpu shadow-xl z-20 border-y-4 border-[#5a7a1b]">
      <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-xl md:text-2xl font-black italic tracking-widest">{text}</span>
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
          </div>
        ))}
      </div>

      <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-8">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-xl md:text-2xl font-black italic tracking-widest">{text}</span>
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
          </div>
        ))}
      </div>
    </div>
  );
}
