import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, MonitorSmartphone, LayoutTemplate, Zap } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';

const phrases = [
  "Stunning Websites",
  "Shopify Stores",
  "Online Empires",
  "Without Coding"
];

const FuturisticStoreDesktopUI = () => (
  // Scale 1280px layout into the 700px container
  <div className="w-[1280px] h-[800px] origin-top-left scale-[0.546] bg-[#FCFBF9] flex flex-col font-sans select-none pointer-events-none text-[#2C2C2C] relative">
    {/* Navbar */}
    <div className="flex justify-between items-center px-12 py-6 border-b border-[#E8E1DA] bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#D4A373] shadow-[0_0_15px_rgba(212,163,115,0.3)]" />
        <div className="text-2xl font-black tracking-widest text-[#2C2C2C]">V E L V E T</div>
      </div>
      <div className="flex gap-10 font-bold text-[#2C2C2C]/70 text-sm tracking-widest uppercase">
        <span className="text-[#D4A373]">Home</span>
        <span>Skincare</span>
        <span>Best Sellers</span>
        <span>About</span>
      </div>
      <div className="flex gap-4 items-center">
        <div className="text-sm font-bold tracking-widest uppercase">Cart (2)</div>
        <div className="w-10 h-10 bg-[#E8E1DA]/50 rounded-full flex items-center justify-center">
           <LayoutTemplate className="w-5 h-5 text-[#2C2C2C]" />
        </div>
      </div>
    </div>

    {/* Hero Section */}
    <div className="relative w-full py-32 flex flex-col items-center justify-center border-b border-[#E8E1DA] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#E5989B]/10 rounded-full blur-[100px]" />
      <div className="text-sm font-bold tracking-[0.3em] text-[#D4A373] mb-6 uppercase border border-[#D4A373]/30 px-6 py-2 rounded-full bg-[#D4A373]/5 backdrop-blur-sm">
        The Signature Collection
      </div>
      <h1 className="text-7xl font-black text-center leading-[1.1] tracking-tight text-[#1A1A1A] mb-8 relative z-10 max-w-4xl">
        Pure Elegance in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A373] to-[#E5989B]">Every Drop.</span>
      </h1>
      <p className="text-xl text-[#2C2C2C]/60 text-center max-w-2xl mb-12 relative z-10 font-medium">
        Discover award-winning formulas designed to glow from within. Beautifully crafted for your daily rituals.
      </p>
      <div className="flex gap-6 relative z-10">
        <div className="px-10 py-5 bg-[#D4A373] text-white rounded-full font-black text-lg tracking-wider shadow-[0_10px_30px_rgba(212,163,115,0.3)]">
          SHOP THE GLOW
        </div>
        <div className="px-10 py-5 border border-[#2C2C2C]/10 rounded-full font-bold text-lg tracking-wider bg-white/50 backdrop-blur-sm">
          EXPLORE
        </div>
      </div>
    </div>

    {/* Product Grid */}
    <div className="px-12 py-20 bg-[#F5F2EF] flex-1">
      <div className="flex justify-between items-end mb-12">
        <h2 className="text-3xl font-black tracking-widest uppercase text-[#1A1A1A]">Curated For You</h2>
        <div className="text-sm font-bold text-[#D4A373] tracking-widest uppercase flex items-center gap-2">
          View All <ArrowRight className="w-4 h-4" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-8">
        {[
          { name: "Luminous Serum", price: "₹3,499", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400" },
          { name: "Velvet Matte", price: "₹1,899", img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400" },
          { name: "Aura Essence", price: "₹4,299", img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=400" },
          { name: "Silk Primer", price: "₹2,299", img: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=400" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col gap-4 group">
            <div className="aspect-[4/5] rounded-2xl bg-white overflow-hidden relative border border-[#E8E1DA] group-hover:border-[#D4A373]/50 transition-colors shadow-sm">
              <img src={item.img} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-white/90 to-transparent translate-y-1/2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-full py-3 bg-[#1A1A1A] text-white text-center font-bold tracking-widest text-sm rounded-lg">
                  QUICK ADD
                </div>
              </div>
            </div>
            <div>
               <div className="text-lg font-bold tracking-wider text-[#1A1A1A]">{item.name}</div>
               <div className="text-[#D4A373] font-bold mt-1">{item.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const FuturisticStoreMobileUI = () => (
  <div className="w-full h-full bg-[#FCFBF9] flex flex-col font-sans select-none pointer-events-none text-[#2C2C2C] relative">
    
    {/* Floating Notification Popup */}
    <motion.div 
      animate={{ y: [-60, 10, 10, 10, -60], opacity: [0, 1, 1, 1, 0] }}
      transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, repeatDelay: 2 }}
      className="absolute top-4 left-3 right-3 bg-white/95 backdrop-blur-xl border border-[#E8E1DA] rounded-2xl p-3 z-50 flex items-center gap-3 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
    >
       <div className="w-8 h-8 bg-[#D4A373]/10 rounded-xl flex items-center justify-center text-sm shadow-sm border border-[#D4A373]/20">
          🛍️
       </div>
       <div className="flex flex-col">
          <div className="text-xs font-black text-[#D4A373] leading-tight">Order Received</div>
          <div className="text-[9px] text-[#2C2C2C]/50">Just now via Stripe</div>
       </div>
    </motion.div>

    {/* Header */}
    <div className="pt-10 pb-4 px-5 flex justify-between items-center bg-white/90 backdrop-blur-md z-40 relative border-b border-[#E8E1DA]">
       <div className="flex gap-2 items-center">
          <div className="w-5 h-5 bg-[#D4A373] rounded-full shadow-sm" />
          <div className="text-sm font-black tracking-widest text-[#1A1A1A]">V E L V E T</div>
       </div>
       <div className="w-8 h-8 rounded-full flex justify-center items-center relative">
          <div className="absolute top-1 right-1 w-2 h-2 bg-[#D4A373] rounded-full animate-pulse" />
          <LayoutTemplate className="w-5 h-5 text-[#1A1A1A]" />
       </div>
    </div>

    {/* Scrollable Body */}
    <motion.div className="flex-1 overflow-hidden relative">
       {/* Inner scroll container */}
       <motion.div 
         className="p-4 flex flex-col gap-6"
         animate={{ y: [0, -250, 0] }}
         transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
       >
          {/* Main Product Feature */}
          <div className="w-full aspect-[4/5] bg-white rounded-3xl relative overflow-hidden border border-[#E8E1DA] shadow-sm">
             <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-90" />
             <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent" />
             <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col gap-2">
                <div className="text-[10px] bg-[#D4A373]/10 text-[#D4A373] border border-[#D4A373]/20 backdrop-blur-md px-3 py-1 rounded-full w-fit font-bold tracking-widest uppercase">Bestseller</div>
                <div className="text-2xl font-black text-[#1A1A1A] leading-tight">LUMINOUS SERUM</div>
                <div className="text-lg font-bold text-[#D4A373] mb-2">₹3,499</div>
                <div className="w-full py-3.5 bg-[#1A1A1A] rounded-xl flex justify-center items-center text-white font-black tracking-widest text-xs shadow-md">
                   ADD TO CART
                </div>
             </div>
          </div>

          {/* Mini Grid */}
          <div className="grid grid-cols-2 gap-3">
             <div className="aspect-[3/4] bg-white rounded-2xl border border-[#E8E1DA] overflow-hidden relative shadow-sm">
                <img src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=300&auto=format&fit=crop" className="w-full h-full object-cover opacity-90" />
                <div className="absolute bottom-2 left-2 text-[10px] font-bold text-[#1A1A1A] bg-white/80 px-2 py-0.5 rounded backdrop-blur-sm">Velvet Matte</div>
             </div>
             <div className="aspect-[3/4] bg-white rounded-2xl border border-[#E8E1DA] overflow-hidden relative shadow-sm">
                <img src="https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=300&auto=format&fit=crop" className="w-full h-full object-cover opacity-90" />
                <div className="absolute bottom-2 left-2 text-[10px] font-bold text-[#1A1A1A] bg-white/80 px-2 py-0.5 rounded backdrop-blur-sm">Silk Primer</div>
             </div>
          </div>
       </motion.div>
    </motion.div>
  </div>
);

const DesktopMockup = () => (
  // Sized up and super glowing
  <div className="relative w-[700px] h-[450px] bg-[#0a0a0a] rounded-t-2xl rounded-b-md border border-brand-primary/30 shadow-[0_0_50px_rgba(199,211,79,0.15)] flex flex-col overflow-hidden ring-1 ring-white/10">
    {/* Inner glow */}
    <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(199,211,79,0.05)] pointer-events-none z-40" />
    
    {/* Mac-like Header */}
    <div className="flex items-center gap-2 px-5 py-4 bg-[#111] border-b border-brand-primary/20 shadow-sm relative z-30">
      <div className="w-3 h-3 rounded-full bg-red-500/80" />
      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
      <div className="w-3 h-3 rounded-full bg-green-500/80" />
      <div className="mx-auto w-1/3 h-2 bg-white/5 rounded-full" />
    </div>
    
    {/* Screen Body */}
    <div className="flex-1 overflow-hidden relative bg-[#050505]">
       <motion.div 
         animate={{ y: ["0%", "-30%"] }} 
         transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
         className="w-full"
       >
         <FuturisticStoreDesktopUI />
       </motion.div>
    </div>
    
    {/* Laptop base hint */}
    <div className="h-3 bg-[#111] w-full border-t border-brand-primary/20 relative z-30 flex justify-center">
       <div className="w-32 h-1.5 bg-[#0a0a0a] rounded-b-md" />
    </div>
  </div>
);

const MobileMockup = () => (
  <motion.div 
    animate={{ y: [-15, 15, -15] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    className="relative w-[240px] h-[500px] bg-black rounded-[40px] border-[6px] border-[#1a1a1a] shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(199,211,79,0.2)] flex flex-col overflow-hidden ring-1 ring-brand-primary/30 z-30"
  >
    {/* Fake Display Outline */}
    <div className="absolute inset-0 rounded-[34px] border-[4px] border-black pointer-events-none z-30" />
    {/* Fake Notch */}
    <div className="absolute top-0 inset-x-0 h-6 bg-black w-[45%] mx-auto rounded-b-[14px] z-50 flex justify-center items-end pb-1.5 ">
      <div className="w-10 h-1 bg-[#222] rounded-full" />
    </div>
    {/* Screen Internal UI */}
    <div className="flex-1 overflow-hidden relative bg-[#050505] rounded-[30px]">
       <FuturisticStoreMobileUI />
    </div>
  </motion.div>
);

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
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-12 relative z-10 w-full mt-10">
        
        {/* Left Content */}
        <div className="w-full lg:w-[45%] text-center lg:text-left relative z-10 flex flex-col justify-center shrink-0">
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

            <h1 className="text-4xl sm:text-5xl md:text-[52px] lg:text-[54px] xl:text-[64px] font-black leading-tight tracking-tight text-white mb-6">
              Build
              <br />
              <div className="min-h-[1.5em] sm:min-h-[1.2em] flex items-start justify-center lg:justify-start pt-2">
                <span className="text-brand-primary drop-shadow-[0_0_25px_rgba(199,211,79,0.3)] bg-gradient-to-r from-brand-primary to-[#e5f073] bg-clip-text text-transparent whitespace-nowrap">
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

        {/* Right 3D Dual-Device Mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          className="w-full lg:w-[52%] relative mt-16 md:mt-24 lg:mt-0 perspective-[1500px] group flex justify-center lg:justify-end shrink-0"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* External ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-brand-primary/10 via-brand-teal/5 to-transparent rounded-full blur-[100px] opacity-60 group-hover:opacity-100 transition duration-700 pointer-events-none" />

          {/* Wrapper handling the 3D tilt */}
          <motion.div 
            style={{ 
              rotateX, 
              rotateY,
              transformStyle: "preserve-3d"
            }}
            className="relative w-full h-[450px] md:h-[550px] flex justify-center lg:justify-end items-center"
          >
            {/* Desktop Mockup (Hidden on mobile entirely) */}
            <div className="hidden md:block absolute transition-transform duration-500 group-hover:scale-[1.02] right-0 md:right-4 top-4">
              {/* Glow border for Desktop */}
              <div className="absolute -inset-2 bg-gradient-to-b from-brand-primary/20 to-transparent rounded-[1.5rem] opacity-30 blur-md pointer-events-none" />
              <DesktopMockup />
            </div>

            {/* Reflection Effect */}
            <div className="hidden md:block absolute bottom-[-50px] md:bottom-[-20px] right-0 w-[500px] h-[100px] bg-gradient-to-t from-transparent to-brand-primary/20 blur-[30px] transform skew-x-[-20deg] opacity-70 pointer-events-none" />

            {/* Mobile Mockup (Stacked right for MD, centered solely for Mobile) */}
            <div 
              style={{ transform: "translateZ(80px)" }} 
              className="absolute inset-x-0 mx-auto w-fit md:inset-auto md:w-auto md:right-4 md:-bottom-2 z-20 flex justify-center transition-transform duration-500 group-hover:scale-[1.05] rotate-0 md:rotate-[8deg]"
            >
              {/* Glow border for Mobile */}
              <div className="absolute -inset-1 bg-gradient-to-t from-brand-primary/40 to-transparent rounded-[32px] opacity-40 blur-lg pointer-events-none" />
              <MobileMockup />
            </div>
            
            {/* Live Badge */}
            <div 
              style={{ transform: "translateZ(150px)" }}
              className="absolute top-2 right-2 md:top-4 md:right-8 bg-black/90 backdrop-blur-md border border-brand-primary/30 text-white text-[10px] md:text-xs font-bold tracking-widest px-5 py-2.5 rounded-full z-50 flex items-center gap-2 shadow-[0_10px_30px_rgba(199,211,79,0.3)]"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.9)] animate-pulse" />
              LIVE PREVIEW
            </div>

            {/* Floating Glass Overlay Info */}
            <motion.div 
              style={{ transform: "translateZ(100px)" }}
              className="absolute -bottom-2 -left-2 md:bottom-12 md:-left-4 bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-3 w-max max-w-[280px] z-30 group-hover:border-white/40 transition-colors"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-primary rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(199,211,79,0.5)]">
                 <Zap className="text-brand-darkest w-4 h-4 md:w-5 md:h-5 fill-brand-darkest" />
              </div>
              <div className="pr-1">
                <h4 className="text-white font-bold text-[10px] md:text-[11px] mb-0.5 leading-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">Built in under 2 hours without coding</h4>
                <p className="text-white/60 text-[8px] md:text-[9px] leading-tight">Design premium stores effortlessly.</p>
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
