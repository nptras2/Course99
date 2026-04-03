import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ThemeShowcase() {
  const [themes, setThemes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Dynamically fetch the local themes.json from the public directory
    fetch('/themes.json')
      .then(res => res.json())
      .then(data => {
        setThemes(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Failed to load themes:", err);
        setIsLoading(false);
      });
  }, []);

  if (isLoading || themes.length === 0) {
    return <section className="py-24 bg-brand-bg min-h-[600px] flex items-center justify-center">
       <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
    </section>;
  }

  // Restrict to exactly 20 images maximum
  const limitedThemes = themes.slice(0, 20);

  // Row 1: up to 10 images
  const row1 = limitedThemes.slice(0, 10);
  // Row 2: remaining images (up to 10)
  const row2 = limitedThemes.slice(10, 20);

  // Dynamic duration scaling
  const scrollSpeed1 = row1.length * 4; 
  const scrollSpeed2 = row2.length * 4;

  return (
    <section className="pt-10 pb-24 bg-brand-bg relative overflow-hidden flex flex-col items-center">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10 px-4 mt-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-black text-brand-darkest mb-4 tracking-tight"
        >
          Premium Themes <span className="text-brand-primary drop-shadow-sm">Included</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-base md:text-lg text-brand-dark/70 font-medium max-w-3xl mx-auto"
        >
          Get instant access to a vast library of high-converting Shopify themes used by world-class brands.
        </motion.p>
      </div>

      {/* Showcase Area */}
      <div className="w-full relative py-10 flex flex-col gap-8 md:gap-12">
        
        {/* Gradient edge masks for smooth fade in/out */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-48 bg-gradient-to-r from-brand-bg to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-48 bg-gradient-to-l from-brand-bg to-transparent z-20 pointer-events-none" />

        {/* ROW 1: Moves Left to Right */}
        <div className="flex w-full overflow-hidden group">
          <motion.div 
            className="flex gap-6 md:gap-8 px-4 w-max"
            animate={{ x: ["calc(-100% + 100vw)", "0px"] }} // Left to Right
            transition={{ duration: scrollSpeed1, repeat: Infinity, repeatType: "mirror", ease: "linear" }}
            style={{ '@media (hover: hover)': { ':hover': { animationPlayState: 'paused' } } }}
          >
            {row1.map((theme, i) => (
              <ThemeCard key={`r1-${i}`} theme={theme} />
            ))}
          </motion.div>
        </div>

        {/* ROW 2: Moves Right to Left (Hidden on Mobile) */}
        {row2.length > 0 && (
          <div className="hidden md:flex w-full overflow-hidden group">
            <motion.div 
              className="flex gap-6 md:gap-8 px-4 w-max"
              animate={{ x: ["0px", "calc(-100% + 100vw)"] }} // Right to Left
              transition={{ duration: scrollSpeed2, repeat: Infinity, repeatType: "mirror", ease: "linear" }}
              style={{ '@media (hover: hover)': { ':hover': { animationPlayState: 'paused' } } }}
            >
              {row2.map((theme, i) => (
                <ThemeCard key={`r2-${i}`} theme={theme} />
              ))}
            </motion.div>
          </div>
        )}

      </div>

    </section>
  );
}

function ThemeCard({ theme }) {
  // Use image path for alt text, but completely hide labels from the card as requested previously
  const label = theme.name || theme.image.split('/').pop().replace(/\.[^/.]+$/, "");

  return (
    <div className="relative w-[280px] md:w-[350px] aspect-[10/16] shrink-0 rounded-[2rem] bg-white/40 p-3 shadow-xl border border-white/60 group/card cursor-pointer isolate transform-gpu transition-all duration-500 hover:scale-105 hover:z-30 hover:shadow-[0_20px_40px_rgba(199,211,79,0.3)]">
      
      {/* Ambient Backlight Glow on hover */}
      <div className="absolute -inset-4 bg-brand-primary/20 blur-xl rounded-[3rem] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 -z-10" />

      <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative shadow-inner">
        <img 
          src={theme.image} 
          alt={label} 
          className="w-full h-full object-cover object-top group-hover/card:scale-110 transition-transform duration-700 ease-out bg-gray-100"
          loading="lazy"
        />
      </div>
    </div>
  );
}
