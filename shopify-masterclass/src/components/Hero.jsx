import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, MonitorSmartphone, LayoutTemplate, Zap } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';

const phrases = [
  "Stunning Websites",
  "Shopify Stores",
  "Online Empires",
  "Without Coding"
];

export default function Hero() {
  // Typing Effect State
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Parallax / 3D Tilt State
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  // Particles
  const particles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5
  }));

  // Typing Effect Logic
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    // Slightly slower typing, faster deletion
    const typeSpeed = isDeleting ? 30 : 120;

    let timeout;
    if (!isDeleting && text === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), 2000); // Wait 2s
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      timeout = setTimeout(() => {
        setText((prev) => 
          isDeleting 
            ? currentPhrase.substring(0, prev.length - 1)
            : currentPhrase.substring(0, prev.length + 1)
        );
      }, typeSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-24 px-4 md:px-8 bg-[#0a0f0a] min-h-screen flex items-center">
      
      {/* Dynamic Background Glows */}
      <motion.div 
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-teal/20 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Floating Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-brand-primary/30 blur-[1px] pointer-events-none"
          style={{ width: p.size, height: p.size }}
          initial={{ left: `${p.x}%`, top: `${p.y}%`, opacity: 0 }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.8, 0],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10 w-full mt-10">
        
        {/* Left Content */}
        <div className="flex-1 w-full text-center lg:text-left relative z-10 flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md text-brand-primary font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-8 shadow-[0_0_15px_rgba(199,211,79,0.15)]"
            >
              <div className="w-2 h-2 rounded-full bg-brand-primary shadow-[0_0_8px_rgba(199,211,79,0.8)] animate-pulse" />
              Premium Masterclass
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-black leading-tight tracking-tight text-white mb-6">
              Build
              <br />
              <div className="min-h-[1.5em] sm:min-h-[1.2em] flex items-start justify-center lg:justify-start pt-2">
                <span className="text-brand-primary drop-shadow-[0_0_25px_rgba(199,211,79,0.3)] bg-gradient-to-r from-brand-primary to-[#e5f073] bg-clip-text text-transparent break-words max-w-full">
                  {text}
                </span>
                <motion.span 
                  className="inline-block w-[4px] h-[1em] bg-brand-primary ml-2 rounded-full mt-1 shrink-0"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                />
              </div>
            </h1>

            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl mx-auto lg:mx-0 font-medium">
              Start your online income journey. Access the ultimate library of premium themes and templates.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
              
              {/* Animated Price Reveal */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="flex items-center bg-white/5 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/10 shadow-xl overflow-hidden group"
              >
                <div className="relative z-10 flex items-center">
                  <span className="text-white/40 line-through text-xl font-medium mr-4">₹500</span>
                  <div className="flex items-start">
                    <span className="text-3xl font-black text-brand-primary mt-1">₹</span>
                    <span className="text-5xl font-black text-white group-hover:scale-110 transition-transform duration-300">99</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/0 via-brand-primary/10 to-brand-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </motion.div>

              <div className="flex flex-col items-center lg:items-start w-full sm:w-auto relative group">
                {/* Backdrop ambient glow for button */}
                <div className="absolute -inset-1 bg-brand-primary blur-xl opacity-40 group-hover:opacity-100 transition duration-500 rounded-full" />
                
                <a 
                  href="#payment" 
                  className="relative flex items-center justify-center gap-3 bg-brand-primary text-brand-darkest text-lg md:text-xl font-black px-10 py-5 rounded-full shadow-[0_0_20px_rgba(199,211,79,0.3)] w-full sm:w-auto overflow-hidden transition-all group-hover:scale-[1.02]"
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12" />
                  
                  <span className="relative flex items-center gap-2">
                    ENROLL NOW 
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight strokeWidth={3} className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </span>
                </a>
                
              </div>
            </div>
            
            <div className="mt-8">
               <span className="text-xs font-bold text-white/50 flex items-center justify-center lg:justify-start gap-1 uppercase tracking-widest">
                  <Sparkles size={12} className="text-brand-primary" />
                  Instant Access immediately after Payment
                </span>
            </div>

            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
              className="mt-12 flex items-center justify-center lg:justify-start gap-6 border-t border-white/10 pt-8"
            >
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-[#0a0f0a] overflow-hidden bg-gray-800 shadow-lg relative hover:-translate-y-2 transition-transform cursor-pointer">
                    <img src={`https://i.pravatar.cc/100?img=${i+40}`} alt="Student" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm font-medium text-white/60">
                Joined by <span className="font-bold text-white">12,400+</span><br/> Students Today
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right 3D Live UI Mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          className="flex-1 w-full max-w-[550px] relative mt-16 lg:mt-0 perspective-[1200px]"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* External animated gradient border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary via-brand-teal to-brand-primary rounded-[2.5rem] opacity-30 blur-md group-hover:opacity-70 transition duration-1000 animate-pulse" />

          {/* Wrapper for 3D tilt */}
          <motion.div 
            style={{ 
              rotateX, 
              rotateY,
              transformStyle: "preserve-3d"
            }}
            className="relative rounded-[2.5rem] bg-[#0f140f]/80 backdrop-blur-3xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 group h-[600px] flex flex-col"
          >
            
            {/* Live Badge */}
            <div 
              style={{ transform: "translateZ(30px)" }}
              className="absolute -top-4 -right-4 bg-black border border-white/20 text-white text-[10px] font-bold tracking-widest px-4 py-2 rounded-full z-50 flex items-center gap-2 shadow-2xl"
            >
              <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse" />
              LIVE PREVIEW
            </div>

            {/* Fake Website Browser Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 rounded-t-[2rem] border-b border-white/10">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto w-1/2 h-5 bg-white/5 rounded-full flex items-center justify-center border border-white/5">
                <span className="text-[9px] text-white/30 tracking-widest font-mono">localhost:3000</span>
              </div>
            </div>

            {/* Fake Website Content Area with Auto Scroll */}
            <div className="flex-1 relative overflow-hidden bg-[#fafafa] rounded-b-[2rem]">
               
               {/* Website Navbar */}
               <div className="absolute top-0 left-0 right-0 h-14 bg-white/80 backdrop-blur-md border-b border-black/5 z-20 flex items-center justify-between px-6">
                 <div className="w-20 h-4 bg-gray-200 rounded-full" />
                 <div className="flex gap-3">
                   <div className="w-8 h-2 bg-gray-200 rounded-full" />
                   <div className="w-8 h-2 bg-gray-200 rounded-full" />
                   <div className="w-8 h-2 bg-gray-200 rounded-full" />
                 </div>
               </div>

               {/* Scrolling Body */}
               <motion.div 
                 className="pt-20 px-6 pb-6 space-y-6"
                 animate={{ y: [0, -350, 0] }}
                 transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
               >
                 {/* Hero block inside fake web */}
                 <div className="w-full aspect-[21/9] bg-gradient-to-br from-gray-200 to-gray-100 rounded-2xl flex items-center justify-center shadow-inner">
                   <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center">
                     <MonitorSmartphone className="text-gray-400 w-6 h-6" />
                   </div>
                 </div>

                 <div className="flex gap-4 items-center">
                   <div className="flex-1 space-y-3">
                     <div className="w-3/4 h-6 bg-gray-200 rounded-md" />
                     <div className="w-1/2 h-3 bg-gray-100 rounded-md" />
                     <div className="w-5/6 h-3 bg-gray-100 rounded-md" />
                   </div>
                   <div className="w-24 h-24 bg-gray-100 rounded-2xl flex-shrink-0 flex items-center justify-center">
                      <LayoutTemplate className="text-gray-300 w-8 h-8" />
                   </div>
                 </div>

                 {/* Grid of items */}
                 <div className="grid grid-cols-2 gap-4">
                   {[1, 2, 3, 4].map(i => (
                     <div key={i} className="aspect-square bg-gray-100 rounded-2xl border border-gray-200" />
                   ))}
                 </div>
               </motion.div>
            </div>

            {/* Floating Glass Overlay Info */}
            <motion.div 
              style={{ transform: "translateZ(50px)" }}
              className="absolute -bottom-8 -left-8 bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl shadow-2xl flex items-center gap-4 w-[110%] md:w-auto md:max-w-[320px]"
            >
              <div className="w-12 h-12 bg-brand-primary rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(199,211,79,0.5)]">
                 <Zap className="text-brand-darkest w-6 h-6 fill-brand-darkest" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm mb-1">Zero Coding Required</h4>
                <p className="text-white/60 text-xs">Design premium stores effortlessly matching world-class standards.</p>
              </div>
            </motion.div>

          </motion.div>
        </motion.div>

      </div>
      
      {/* Required style for shimmer animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </section>
  );
}
