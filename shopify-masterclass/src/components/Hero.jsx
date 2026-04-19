import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, MonitorSmartphone, LayoutTemplate, Zap } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';

const phrases = [
  "Stunning Websites",
  "Shopify Stores",
  "Online Empires",
  "Without Coding"
];

const PREMIUM_PRODUCTS = [
  { 
    name: "Apex Minimalist Watch", 
    price: "₹4,999", 
    oldPrice: "₹9,999", 
    img: "/mockup-assets/watch.png", 
    badge: "Best Seller",
    tag: "Luxury"
  },
  { 
    name: "Aura Noise-Canceling Pods", 
    price: "₹2,499", 
    oldPrice: "₹4,999", 
    img: "/mockup-assets/earbuds.png", 
    badge: "50% OFF",
    tag: "Audio"
  },
  { 
    name: "Nomad Leather Backpack", 
    price: "₹3,299", 
    oldPrice: "₹6,499", 
    img: "/mockup-assets/backpack.png", 
    badge: "Limited Stock",
    tag: "Travel"
  },
  { 
    name: "Vanguard Urban Sneaker", 
    price: "₹1,899", 
    oldPrice: "₹3,799", 
    img: "/mockup-assets/sneaker.png", 
    badge: "New Arrival",
    tag: "Fashion"
  },
];

const FuturisticStoreDesktopUI = () => (
  <div className="w-[1280px] h-[800px] origin-top-left scale-[0.546] bg-white flex flex-col font-sans select-none pointer-events-none text-[#1a1a1a] relative">
    {/* Clean Shopify Navbar */}
    <div className="flex justify-between items-center px-12 py-5 border-b border-gray-100 bg-white/90 backdrop-blur-xl sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-teal flex items-center justify-center text-brand-darkest font-black text-xl shadow-lg shadow-brand-primary/20">S</div>
        <div className="text-2xl font-black tracking-tight text-[#1a1a1a]">course.qzz.io</div>
      </div>
      <div className="flex gap-10 font-bold text-gray-400 text-sm tracking-wide uppercase">
        <span className="text-brand-primary font-black border-b-2 border-brand-primary pb-1">Home</span>
        <span className="hover:text-[#1a1a1a] transition-colors">Shop</span>
        <span className="hover:text-[#1a1a1a] transition-colors">Collections</span>
        <span className="hover:text-[#1a1a1a] transition-colors">Contact</span>
      </div>
      <div className="flex gap-6 items-center">
        <div className="relative">
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-brand-primary text-brand-darkest flex items-center justify-center rounded-full text-[10px] font-black shadow-sm">2</div>
          <Zap className="w-6 h-6 text-gray-800" />
        </div>
        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
           <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
        </div>
      </div>
    </div>

    {/* Elegant Hero inside screen */}
    <div className="relative w-full py-24 flex flex-col items-center justify-center bg-gray-50/50 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="text-[10px] font-black tracking-[0.4em] text-brand-primary mb-5 uppercase px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 backdrop-blur-sm">
        Premium Collection 2024
      </div>
      <h1 className="text-6xl font-black text-center leading-[1.05] tracking-tight text-[#1a1a1a] mb-6 max-w-3xl">
        High-End Aesthetics <br/> <span className="text-gray-400">For Your Digital Empire.</span>
      </h1>
      <p className="text-lg text-gray-500 text-center max-w-xl mb-10 font-medium">
        Experience the fusion of minimalist design and high-conversion layouts. Built for the modern entrepreneur.
      </p>
      <div className="flex gap-4">
        <div className="px-10 py-5 bg-[#1a1a1a] text-white rounded-xl font-black text-sm tracking-widest uppercase shadow-2xl">
          Shop Now
        </div>
        <div className="px-10 py-5 border-2 border-gray-200 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-gray-100 transition-colors">
          View Collections
        </div>
      </div>
    </div>

    {/* Product Grid */}
    <div className="px-12 py-16 bg-white flex-1 border-t border-gray-50">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-[#1a1a1a]">Featured Products</h2>
          <p className="text-gray-400 text-sm font-medium mt-1">Carefully selected for maximum performance.</p>
        </div>
        <div className="px-6 py-2.5 bg-gray-50 border border-gray-100 rounded-full text-xs font-black text-gray-800 tracking-widest uppercase flex items-center gap-2">
          View All <ArrowRight className="w-4 h-4" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-8">
        {PREMIUM_PRODUCTS.map((item, i) => (
          <div key={i} className="flex flex-col gap-5 group">
            <div className="aspect-[4/5] rounded-[2rem] bg-gray-50 overflow-hidden relative border border-gray-100 group-hover:border-brand-primary/40 transition-all duration-500 shadow-sm group-hover:shadow-xl group-hover:shadow-brand-primary/5">
              {item.badge && (
                <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black tracking-widest uppercase text-brand-darkest border border-gray-100 shadow-sm">
                   {item.badge}
                </div>
              )}
              <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-x-5 bottom-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <div className="w-full py-4 bg-[#1a1a1a] text-white text-center font-black tracking-widest text-[10px] rounded-2xl shadow-2xl uppercase">
                  Add to Cart
                </div>
              </div>
            </div>
            <div className="px-2">
               <div className="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-1">{item.tag}</div>
               <div className="text-lg font-bold tracking-tight text-[#1a1a1a]">{item.name}</div>
               <div className="flex items-center gap-3 mt-1.5">
                  <div className="text-[#1a1a1a] font-black text-xl">{item.price}</div>
                  <div className="text-gray-300 line-through text-sm font-bold">{item.oldPrice}</div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const FuturisticStoreMobileUI = () => (
  <div className="w-full h-full bg-white flex flex-col font-sans select-none pointer-events-none text-[#1a1a1a] relative">
    {/* Floating Success Notification */}
    <motion.div 
      animate={{ y: [-60, 10, 10, 10, -60], opacity: [0, 1, 1, 1, 0] }}
      transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, repeatDelay: 2 }}
      className="absolute top-4 left-3 right-3 bg-white/95 backdrop-blur-xl border border-gray-100 rounded-2xl p-3 z-50 flex items-center gap-3 shadow-[0_15px_35px_rgba(0,0,0,0.08)]"
    >
       <div className="w-9 h-9 bg-brand-primary/10 rounded-xl flex items-center justify-center text-lg shadow-sm border border-brand-primary/20">
          ✨
       </div>
       <div className="flex flex-col">
          <div className="text-xs font-black text-brand-darkest leading-tight">Order Proccessed</div>
          <div className="text-[9px] text-gray-500">Just arrived from New York</div>
       </div>
    </motion.div>

    {/* Compact Header */}
    <div className="pt-10 pb-4 px-6 flex justify-between items-center bg-white/90 backdrop-blur-xl z-40 relative border-b border-gray-50">
       <div className="flex gap-2.5 items-center">
          <div className="w-6 h-6 bg-brand-primary rounded-lg flex items-center justify-center font-black text-xs">S</div>
          <div className="text-[13px] font-black tracking-tight text-[#1a1a1a]">course.qzz.io</div>
       </div>
       <div className="flex items-center gap-4">
          <div className="relative">
             <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-brand-primary text-brand-darkest flex items-center justify-center rounded-full text-[8px] font-bold">1</div>
             <Zap className="w-4.5 h-4.5 text-gray-800" />
          </div>
          <div className="w-2 h-2 rounded-full bg-brand-primary" />
       </div>
    </div>

    {/* Infinite scroll items */}
    <motion.div className="flex-1 overflow-hidden relative">
       <motion.div 
         className="p-5 flex flex-col gap-8"
         animate={{ y: [0, -400, 0] }}
         transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
       >
          {/* Featured Mobile Product */}
          <div className="w-full aspect-[4/5] bg-gray-50 rounded-[2.5rem] relative overflow-hidden border border-gray-100 shadow-sm">
             <img src="/mockup-assets/watch.png" className="absolute inset-0 w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
             <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col gap-2">
                <div className="text-[9px] bg-brand-primary text-brand-darkest px-3 py-1 rounded-full w-fit font-black tracking-widest uppercase shadow-sm">Best Seller</div>
                <div className="text-2xl font-black text-[#1a1a1a] leading-tight">APEX CHRONO</div>
                <div className="flex items-center gap-2 mb-2">
                   <div className="text-xl font-black text-[#1a1a1a]">₹4,999</div>
                   <div className="text-xs text-gray-400 line-through font-bold">₹9,999</div>
                </div>
                <div className="w-full py-4 bg-[#1a1a1a] rounded-2xl flex justify-center items-center text-white font-black tracking-widest text-[10px] shadow-xl uppercase">
                   Add to Cart
                </div>
             </div>
          </div>

          {/* Simple Card Grid */}
          <div className="grid grid-cols-2 gap-4">
             <div className="aspect-[3/4] bg-gray-50 rounded-3xl border border-gray-50 overflow-hidden relative shadow-sm">
                <img src="/mockup-assets/earbuds.png" className="w-full h-full object-cover" />
                <div className="absolute bottom-3 left-3 text-[8px] font-black text-[#1a1a1a] bg-white/90 px-3 py-1.5 rounded-full backdrop-blur-sm shadow-sm">AURA PODS</div>
             </div>
             <div className="aspect-[3/4] bg-gray-50 rounded-3xl border border-gray-50 overflow-hidden relative shadow-sm">
                <img src="/mockup-assets/backpack.png" className="w-full h-full object-cover" />
                <div className="absolute bottom-3 left-3 text-[8px] font-black text-[#1a1a1a] bg-white/90 px-3 py-1.5 rounded-full backdrop-blur-sm shadow-sm">NOMAD PACK</div>
             </div>
          </div>
       </motion.div>
    </motion.div>
  </div>
);


const DesktopMockup = () => (
  <div className="relative w-[700px] h-[450px] bg-[#0a0a0a] rounded-t-2xl rounded-b-md border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden ring-1 ring-white/5">
    {/* Screen Header */}
    <div className="flex items-center gap-2 px-5 py-3.5 bg-[#111] border-b border-white/5 relative z-30">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
      </div>
      <div className="mx-auto w-1/3 h-5 bg-white/5 rounded-md flex items-center justify-center">
         <div className="w-20 h-1.5 bg-white/10 rounded-full" />
      </div>
    </div>
    
    {/* Screen Body */}
    <div className="flex-1 overflow-hidden relative bg-white">
       <motion.div 
         animate={{ y: ["0%", "-35%"] }} 
         transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
         className="w-full"
       >
         <FuturisticStoreDesktopUI />
       </motion.div>
    </div>
  </div>
);

const MobileMockup = () => (
  <motion.div 
    animate={{ y: [-15, 15, -15] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    className="relative w-[240px] h-[500px] bg-[#050505] rounded-[48px] border-[8px] border-[#181818] shadow-[0_40px_100px_rgba(0,0,0,0.9),0_0_50px_rgba(199,211,79,0.1)] flex flex-col overflow-hidden ring-1 ring-white/10 z-30"
  >
    {/* Dynamic Island */}
    <div className="absolute top-0 inset-x-0 h-8 bg-[#181818] w-[45%] mx-auto rounded-b-[18px] z-50 flex justify-center items-end pb-2">
      <div className="w-10 h-1 bg-[#252525] rounded-full" />
    </div>
    {/* Screen Internal UI */}
    <div className="flex-1 overflow-hidden relative bg-white rounded-[32px] m-1">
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
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-20 md:pb-32 px-4 md:px-8 bg-[#0a0f0a] min-h-screen flex items-center">
      
      {/* Dynamic Background Glows - Reduced Intensity */}
      <motion.div 
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[150px] -translate-y-1/3 translate-x-1/3"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-teal/10 rounded-full blur-[150px] translate-y-1/3 -translate-x-1/3"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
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
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-8 relative z-10 w-full">
        
        {/* Left Content */}
        <div className="w-full lg:w-[48%] text-center lg:text-left relative z-10 flex flex-col justify-center shrink-0 lg:pl-4">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center lg:items-start"
          >
            {/* 1. Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md text-brand-primary font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-6 shadow-[0_0_15px_rgba(199,211,79,0.1)]"
            >
              <div className="w-2 h-2 rounded-full bg-brand-primary shadow-[0_0_8px_rgba(199,211,79,0.8)] animate-pulse" />
              Premium Masterclass
            </motion.div>

            {/* 2. Big Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-[52px] lg:text-[56px] xl:text-[68px] font-black leading-tight tracking-tight text-white mb-6">
              Build
              <br />
              <div className="min-h-[1.5em] sm:min-h-[1.2em] flex items-start justify-center lg:justify-start pt-2">
                <span className="text-brand-primary drop-shadow-[0_0_25px_rgba(199,211,79,0.2)] bg-gradient-to-r from-brand-primary to-[#e5f073] bg-clip-text text-transparent whitespace-nowrap">
                  {text}
                </span>
                <motion.span 
                  className="inline-block w-[4px] h-[1em] bg-brand-primary ml-2 rounded-full mt-1 shrink-0"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                />
              </div>
            </h1>

            {/* 3. Short Description */}
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-lg lg:max-w-md font-medium leading-relaxed">
              Learn Shopify No-Code & Build High-Converting Stores. Access the ultimate library of premium themes and templates.
            </p>

            {/* 4. Combined Price + CTA Row */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto bg-white/5 border border-white/10 p-2 sm:p-2.5 rounded-[2rem] backdrop-blur-xl mb-4 group/row transition-all duration-500 hover:bg-white/10 hover:border-white/20">
              
              {/* Compact Price Info */}
              <div className="flex items-center px-6 py-3 bg-black/40 rounded-full border border-white/5 shadow-inner">
                <span className="text-white/30 line-through text-sm font-bold mr-3">₹499</span>
                <div className="flex items-baseline">
                  <span className="text-brand-primary font-black text-xs mr-0.5">₹</span>
                  <span className="text-2xl font-black text-white">99</span>
                </div>
              </div>

              {/* Dominant CTA Button */}
              <a 
                href="#payment" 
                className="relative flex-1 sm:flex-none flex items-center justify-center gap-3 bg-brand-primary text-brand-darkest text-base md:text-lg font-black px-8 py-4 rounded-full shadow-[0_20px_40px_-12px_rgba(199,211,79,0.2)] w-full sm:w-auto overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="absolute inset-0 -translate-x-full group-hover/row:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                <span className="relative flex items-center gap-2">
                  Get Instant Access
                  <ArrowRight strokeWidth={3} className="w-5 h-5" />
                </span>
              </a>
            </div>

            {/* Supporting Text */}
            <p className="text-[10px] md:text-xs font-bold text-white/40 mb-10 tracking-widest uppercase">
              Instant access after payment verification
            </p>
            
            {/* 5. Trust Badges below */}
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
               className="w-full max-w-lg lg:max-w-none border-t border-white/10 pt-8"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {[
                  { label: "Instant Access", icon: "✔" },
                  { label: "One-Time Payment", icon: "✔" },
                  { label: "Beginner Friendly", icon: "✔" },
                  { label: "No Hidden Charges", icon: "✔" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-[9px] md:text-[10px] font-bold text-white/50 uppercase tracking-widest whitespace-nowrap">
                    <span className="text-brand-primary text-xs">{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-5 mt-8 opacity-80">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0f0a] overflow-hidden bg-gray-800 shadow-md">
                      <img src={`https://i.pravatar.cc/100?img=${i+40}`} alt="Student" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="text-xs font-medium text-white/50 leading-tight">
                  Joined by <span className="font-bold text-white">12,400+</span><br/> Students Today
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right 3D Dual-Device Mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          className="w-full lg:w-[50%] relative mt-16 md:mt-24 lg:mt-0 perspective-[2000px] group flex justify-center lg:justify-end shrink-0"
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
              className="absolute -bottom-6 -left-2 md:bottom-8 md:-left-12 bg-brand-darkest/80 backdrop-blur-2xl border border-white/10 p-4 rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex flex-col gap-3 min-w-[240px] z-30 group-hover:border-brand-primary/30 transition-all duration-500"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(199,211,79,0.4)]">
                   <LayoutTemplate className="text-brand-darkest w-5 h-5" />
                </div>
                <div>
                   <h4 className="text-white font-black text-xs uppercase tracking-widest">Premium Templates</h4>
                   <p className="text-brand-primary font-bold text-[9px] uppercase tracking-[0.2em]">Ready to Launch</p>
                </div>
              </div>
              <div className="h-px bg-white/10 w-full" />
              <p className="text-white/70 text-[11px] leading-relaxed font-medium">
                Create high-end Shopify stores like this <span className="text-white font-bold">without writing a single line of code.</span>
              </p>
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
