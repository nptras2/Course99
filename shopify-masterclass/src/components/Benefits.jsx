import { useState } from 'react';
import { Code2, MonitorPlay, GraduationCap, Infinity, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Benefits() {
  const [openIndex, setOpenIndex] = useState(null);

  const benefits = [
    {
      icon: Code2,
      rawTitle: '150+ Ready-Made\nWebsite Codes',
      highlight: '150+',
      desc: 'Copy and paste professional designs directly into your store. Zero technical knowledge required.'
    },
    {
      icon: MonitorPlay,
      rawTitle: '500+ Shopify Premium\nThemes',
      highlight: '500+',
      desc: 'Access the extensive and hyped theme collections. Worth over ₹10,000 for free.',
      badge: 'Worth ₹10,000+'
    },
    {
      icon: GraduationCap,
      rawTitle: 'Beginner Friendly\nTutorials',
      highlight: null,
      desc: 'Step-by-step guidance designed for those who have never built a website before.'
    },
    {
      icon: Infinity,
      rawTitle: 'Lifetime Access &\nUpdates',
      highlight: null,
      desc: 'One-time payment. Forever access to the curriculum and new theme additions.'
    }
  ];

  const renderTitle = (rawTitle, highlight) => {
    if (!highlight) return rawTitle;
    const parts = rawTitle.split(highlight);
    return (
      <>
        {parts[0]}<span className="text-brand-primary">{highlight}</span>{parts[1]}
      </>
    );
  };

  return (
    <section className="py-10 md:py-12 px-4 md:px-8 bg-brand-bg relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-4xl font-black text-brand-darkest">
            Why This <span className="text-brand-secondary underline decoration-brand-primary decoration-4 underline-offset-8">Masterclass?</span>
          </h2>
        </div>

        {/* --- DESKTOP GRID LAYOUT --- */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={`desktop-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group relative bg-white/60 backdrop-blur-md rounded-[1.5rem] p-5 md:p-6 shadow-lg shadow-black/[0.03] border border-white/60 hover:shadow-[0_15px_30px_rgba(199,211,79,0.15)] hover:-translate-y-1 hover:-translate-x-0.5 transition-all duration-300 isolate"
              >
                {/* Background glow on hover */}
                <div className="absolute -inset-2 bg-brand-primary/10 blur-xl rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                {benefit.badge && (
                  <div className="absolute -top-3 -right-2 bg-brand-darkest text-brand-primary text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md border border-brand-primary/20 z-10">
                    {benefit.badge}
                  </div>
                )}

                <div className="w-12 h-12 rounded-xl bg-brand-bg flex items-center justify-center mb-5 border border-brand-primary/20 shadow-inner group-hover:bg-white group-hover:border-brand-primary/40 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-brand-secondary group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-black text-brand-darkest mb-2 whitespace-pre-line leading-tight">
                  {renderTitle(benefit.rawTitle, benefit.highlight)}
                </h3>
                <p className="text-brand-dark/70 text-sm font-medium leading-relaxed">
                  {benefit.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* --- MOBILE ACCORDION LAYOUT --- */}
        <div className="flex flex-col md:hidden gap-2">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            const isOpen = openIndex === i;

            return (
              <motion.div
                key={`mobile-${i}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className={`bg-white/80 backdrop-blur-sm border rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-brand-primary/40 shadow-sm' : 'border-black/[0.04] shadow-sm'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-3 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-brand-primary/10 border-brand-primary/30' : 'bg-brand-bg border-transparent'}`}>
                      <Icon className={`w-5 h-5 transition-colors duration-300 ${isOpen ? 'text-brand-primary' : 'text-brand-secondary'}`} />
                    </div>
                    {/* Replaced \n with space for inline mobile title display */}
                    <h3 className="text-sm font-bold text-brand-darkest pr-2 leading-tight">
                      {renderTitle(benefit.rawTitle.replace('\n', ' '), benefit.highlight)}
                    </h3>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-brand-dark/40 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-primary' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-3 pb-3 pt-1 ml-[52px] border-t border-black/[0.03]">
                        {benefit.badge && (
                          <span className="inline-block bg-brand-primary/10 text-brand-darkest text-[10px] font-bold px-2 py-0.5 rounded border border-brand-primary/20 mb-1 mt-1">
                            {benefit.badge}
                          </span>
                        )}
                        <p className={`text-brand-dark/70 text-xs font-medium leading-relaxed ${benefit.badge ? 'mt-1' : 'mt-1'}`}>
                          {benefit.desc}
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
    </section>
  );
}
