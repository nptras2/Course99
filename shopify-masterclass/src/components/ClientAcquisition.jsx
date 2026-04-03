import { useState } from 'react';
import { Code2, Search, MessageSquare, Handshake, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ClientAcquisition() {
  const [openIndex, setOpenIndex] = useState(null);

  const steps = [
    {
      icon: Code2,
      title: 'Learn Skills',
      desc: 'Build websites fast using ready tools'
    },
    {
      icon: Search,
      title: 'Find Clients',
      desc: 'Discover people already looking for websites'
    },
    {
      icon: MessageSquare,
      title: 'Send Message',
      desc: 'Use proven scripts to reach out'
    },
    {
      icon: Handshake,
      title: 'Close Deals',
      desc: 'Convert leads into paying clients'
    }
  ];

  return (
    <section className="py-10 md:py-16 px-4 md:px-8 bg-brand-darkest relative z-10 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-brand-primary/5 rounded-[100%] blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Floating Text & Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#1A1A1A] px-5 py-2 rounded-full border border-brand-primary/30 shadow-[0_0_20px_rgba(199,211,79,0.1)] mb-4 md:mb-6"
          >
            <span className="text-sm md:text-base font-bold text-white tracking-wide">
              From Beginner → First Client in 7 Days 🚀
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white"
          >
            How You'll Get <span className="text-brand-primary drop-shadow-[0_0_15px_rgba(199,211,79,0.3)]">Clients</span>
          </motion.h2>
        </div>

        {/* --- DESKTOP HORIZONTAL FLOW --- */}
        <div className="hidden md:block relative max-w-5xl mx-auto px-4 pb-4">
          {/* Track Line Background */}
          <div className="absolute top-7 left-[12%] right-[12%] h-1 bg-white/10 rounded-full" />
          
          {/* Animated Glowing Track Line */}
          <div className="absolute top-7 left-[12%] right-[12%] h-1 overflow-hidden rounded-full">
            <motion.div 
              animate={{ x: ["-100%", "400%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-1/4 h-full bg-brand-primary shadow-[0_0_15px_rgba(199,211,79,1)] rounded-full"
            />
          </div>

          <div className="flex justify-between relative">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={`desktop-step-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                  className="flex flex-col items-center w-64 group relative z-10"
                >
                  {/* Step Node Icon Box */}
                  <div className="w-14 h-14 bg-[#1A1A1A] border-2 border-brand-primary/30 rounded-2xl flex items-center justify-center mb-5 shadow-xl relative isolate group-hover:border-brand-primary group-hover:shadow-[0_0_30px_rgba(199,211,79,0.25)] transition-all duration-500">
                    <Icon className="w-6 h-6 text-brand-primary group-hover:scale-110 transition-transform duration-500" />
                    {/* Inner subtle glow */}
                    <div className="absolute inset-0 rounded-xl bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                  </div>

                  {/* Step Info */}
                  <div className="text-center group-hover:-translate-y-1 transition-transform duration-500">
                    <span className="text-brand-primary font-black text-[10px] md:text-xs tracking-widest uppercase mb-1 md:mb-2 block opacity-80">
                      Step {i + 1}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-white/60 text-sm font-medium leading-relaxed px-4">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* --- MOBILE VERTICAL ACCORDION FLOW --- */}
        <div className="md:hidden relative max-w-sm mx-auto px-4 pb-2">
          <div className="flex flex-col gap-3 relative isolate">
            {/* Vertical Track Line Background */}
            <div className="absolute top-8 bottom-8 left-[2.25rem] w-0.5 bg-white/10 -z-10" />

            {steps.map((step, i) => {
              const Icon = step.icon;
              const isOpen = openIndex === i;

              return (
                <motion.div
                  key={`mobile-step-${i}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  className={`bg-[#1A1A1A] rounded-2xl transition-all duration-300 ${isOpen ? 'ring-1 ring-brand-primary/40 shadow-[0_5px_20px_rgba(199,211,79,0.1)]' : 'ring-1 ring-white/5'}`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-3 text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon Block */}
                      <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors duration-300 relative box-content ${isOpen ? 'bg-brand-primary/20 ring-1 ring-brand-primary/50 shadow-[0_0_15px_rgba(199,211,79,0.2)]' : 'bg-[#222] ring-1 ring-white/10'}`}>
                        <Icon className={`w-4 h-4 transition-colors duration-300 ${isOpen ? 'text-brand-primary' : 'text-white/40'}`} />
                      </div>
                      <div>
                        <span className="text-[10px] font-black tracking-widest uppercase text-brand-primary/60 block mb-1">Step {i+1}</span>
                        <h3 className="text-sm font-bold text-white pr-2 leading-tight">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-white/30 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-primary' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-5 pb-5 pt-1 ml-[4.25rem] border-t border-white/5">
                          <p className="text-white/60 text-sm font-medium leading-relaxed mt-3">
                            {step.desc}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
