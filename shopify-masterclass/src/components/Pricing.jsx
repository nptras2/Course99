import { CheckCircle2, ArrowRight, Clock, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const features = [
    'Full Masterclass Course Curriculum',
    '500+ Premium Themes Bundle',
    '150+ Code Snippets (HTML/CSS)',
    'Private Student Community Access'
  ];

  // Particles for background
  const particles = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300 } }
  };

  return (
    <section className="bg-[#0a0f0a] py-10 md:py-16 px-4 md:px-8 relative overflow-hidden text-center text-white z-10 border-t border-white/[0.02]">
      
      {/* Dynamic Ambient Backgrounds */}
      <div className="absolute top-0 right-1/2 translate-x-1/2 w-[800px] h-[800px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <motion.div 
        className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-teal/20 rounded-full blur-[100px] pointer-events-none"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#e5f073]/10 rounded-full blur-[90px] pointer-events-none"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Floating Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-brand-primary/40 blur-[1px] pointer-events-none"
          style={{ width: p.size, height: p.size }}
          initial={{ left: `${p.x}%`, top: `${p.y}%`, opacity: 0 }}
          animate={{
            y: [0, -80, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [0, 0.6, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}
      
      <div className="max-w-4xl mx-auto relative z-20">
        
        {/* Emotional Trigger Headline */}
        <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-2xl md:text-3xl lg:text-4xl font-black mb-2 leading-tight tracking-tight"
        >
          Get Everything For Less Than<br className="hidden md:block"/> The Price of a <span className="text-brand-primary drop-shadow-[0_0_20px_rgba(199,211,79,0.4)]">Coffee ☕</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-base md:text-lg text-white/50 font-medium mb-6"
        >
          One-time investment. Lifetime returns.
        </motion.p>

        {/* Premium Pricing Card */}
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="relative group max-w-2xl mx-auto"
        >
          {/* Animated Glow Border */}
          <div className="absolute -inset-1 rounded-[2.5rem] md:rounded-[3rem] bg-gradient-to-r from-brand-primary via-brand-teal to-brand-primary opacity-30 blur-md group-hover:opacity-70 group-hover:blur-xl transition duration-1000 animate-pulse" />
          
          <motion.div 
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative bg-[#0f140f]/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] md:rounded-[2.5rem] p-5 md:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.6)] group-hover:bg-[#131a13]/90 transition-colors duration-500 overflow-hidden"
          >
            {/* Inner Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent rounded-[2rem] md:rounded-[2.5rem] pointer-events-none" />

            {/* Top Badge */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-3 p-1 z-20">
               <motion.div 
                 animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 10px rgba(199,211,79,0.3)", "0 0 20px rgba(199,211,79,0.8)", "0 0 10px rgba(199,211,79,0.3)"] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="flex items-center gap-2 bg-brand-primary text-brand-darkest font-black text-[10px] md:text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border-2 border-[#0a0f0a]"
               >
                 <Zap size={14} className="fill-brand-darkest" />
                 LIMITED OFFER
               </motion.div>
            </div>

            {/* Price Area */}
            <div className="flex flex-col items-center justify-center mb-6 pt-1">
              <motion.span 
                 initial={{ opacity: 0, x: -20, scale: 0.8 }}
                 whileInView={{ opacity: 1, x: 0, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: 0.4 }}
                 className="text-white/30 font-medium text-lg md:text-xl line-through decoration-red-500/50 decoration-2 mb-1"
              >
                 ₹500
              </motion.span>
              
              <motion.div 
                className="flex items-start relative z-10"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 0.4, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
              >
                <span className="text-2xl md:text-3xl font-black text-brand-primary mt-1 md:mt-2 drop-shadow-[0_0_15px_rgba(199,211,79,0.5)]">₹</span>
                <span className="text-[56px] md:text-[80px] font-black leading-none text-white tracking-tighter drop-shadow-lg">99</span>
                
                <motion.div 
                   className="absolute -right-16 top-0 bg-brand-primary/20 text-brand-primary text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 md:px-3 md:py-1 rounded-full border border-brand-primary/30"
                   initial={{ opacity: 0, y: 10 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.8 }}
                >
                   Today Only
                </motion.div>
              </motion.div>
            </div>

            {/* Urgency Trigger */}
            <div className="flex items-center justify-center gap-2 md:gap-3 mb-8 text-brand-primary/90 font-bold text-xs md:text-sm tracking-wider uppercase border-y border-white/5 py-3 bg-white/[0.02]">
              <Clock size={14} className="animate-pulse" />
              <span>Only <span className="text-white">27 Seats</span> Left</span>
              <span className="hidden sm:inline opacity-50">•</span>
              <span className="hidden sm:inline">Offer Ending Soon ⏳</span>
            </div>

            {/* Sexy Value Stack */}
            <motion.ul 
               variants={containerVariants}
               initial="hidden"
               whileInView="show"
               viewport={{ once: true, margin: "-50px" }}
               className="space-y-4 md:space-y-5 text-left max-w-[280px] md:max-w-[340px] mx-auto mb-8"
            >
              {features.map((feature, i) => (
                <motion.li 
                  key={i} 
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 group/item cursor-default"
                >
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0 border border-brand-primary/20 group-hover/item:border-brand-primary/50 group-hover/item:bg-brand-primary/20 group-hover/item:shadow-[0_0_15px_rgba(199,211,79,0.3)] transition-all">
                    <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-brand-primary" />
                  </div>
                  <span className="text-white/80 font-semibold text-sm md:text-base group-hover/item:text-white transition-colors">{feature}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Irresistible CTA */}
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-2 bg-brand-primary/40 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl pointer-events-none" />
              
              <a 
                href="#payment"
                className="group/btn relative block w-full bg-brand-primary hover:bg-[#b0bd40] transition-all duration-300 text-brand-darkest text-base md:text-lg font-black px-6 py-4 rounded-2xl text-center shadow-[0_0_30px_-5px_rgba(199,211,79,0.5)] active:scale-95"
              >
                {/* Button Shimmer */}
                <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 overflow-hidden rounded-2xl pointer-events-none" />
                
                <span className="relative flex items-center justify-center gap-2 drop-shadow-sm">
                   ENROLL NOW - INSTANT ACCESS
                   <motion.div animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                     <ArrowRight strokeWidth={3} className="w-5 h-5 md:w-6 md:h-6" />
                   </motion.div>
                </span>
              </a>
              
              <div className="mt-4 flex items-center justify-center gap-3 md:gap-4 text-[10px] md:text-xs font-bold uppercase tracking-wider text-white/40">
                <span className="flex items-center gap-1.5 group-hover:text-white/70 transition-colors">
                  <ShieldCheck size={14} className="text-brand-primary/70" />
                  No Hidden Charges
                </span>
                <span className="hidden sm:inline text-white/20">|</span>
                <span className="hidden sm:inline flex items-center gap-1.5 group-hover:text-white/70 transition-colors">
                  <Zap size={14} className="text-brand-primary/70 fill-brand-primary/70" />
                  Instant Access
                </span>
              </div>
            </div>

          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
