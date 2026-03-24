import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

export default function PaymentProcess() {
  const phoneNumber = "919876543210"; 
  const message = "Hi, I have paid ₹99 for the course. Here is my screenshot.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // Auto-play steps
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev >= 4 ? 0 : prev + 1));
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { title: "Pay via UPI", desc: "Scan the QR code or use the payment link to pay just ₹99. It's safe, fast, and secure." },
    { title: "Capture Screenshot", desc: "Take a clear screenshot of your successful payment confirmation page." },
    { title: "Send to WhatsApp", desc: "Click the button below to open WhatsApp and send us the screenshot." },
    { title: "Get Instant Access", desc: "Our system will verify and send you the masterclass login details immediately." },
  ];

  return (
    <section id="payment" className="py-24 px-4 md:px-8 bg-brand-bg relative shrink-0 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-[-50%] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-stretch gap-16 lg:gap-24 relative z-10">
        
        {/* Left: Animated Timeline */}
        <div className="flex-1 w-full py-8">
          <h2 className="text-4xl md:text-5xl font-black text-brand-darkest mb-16 relative inline-block">
            How to Get <span className="text-brand-teal relative z-10">Access?</span>
            <motion.div 
              className="absolute -inset-2 bg-brand-primary/20 blur-xl rounded-full z-0"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </h2>

          <div className="relative pl-6 md:pl-10">
            {/* Background Line (inactive) */}
            <div className="absolute left-[34px] md:left-[50px] top-[24px] bottom-[40px] w-1 bg-black/10 rounded-full" />
            
            {/* Animated Glow Line (active) */}
            <motion.div 
              className="absolute left-[34px] md:left-[50px] top-[24px] w-1 bg-gradient-to-b from-brand-primary to-brand-secondary rounded-full shadow-[0_0_10px_rgba(199,211,79,0.8)] z-0"
              initial={{ height: "0%" }}
              animate={{ height: `${(Math.min(activeStep, 3) / 3) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />

            {/* Traveling indicator dot */}
            <motion.div 
               className="absolute left-[30.5px] md:left-[46.5px] w-3 h-3 bg-white border-2 border-brand-primary rounded-full shadow-[0_0_15px_rgba(199,211,79,1)] z-10"
               initial={{ top: "24px" }}
               animate={{ top: `calc(24px + ${(Math.min(activeStep, 3) / 3) * 100}% - ${Math.min(activeStep, 3) === 3 ? '12px' : '0px'})` }}
               transition={{ duration: 0.6, ease: "easeInOut" }}
            />

            <div className="space-y-12 relative z-20">
              {steps.map((step, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;

                return (
                  <motion.div 
                    key={index}
                    className="relative flex items-start gap-8"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {/* Glowing background for active step */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="absolute -inset-10 bg-gradient-radial from-brand-primary/10 to-transparent blur-xl rounded-full z-0 pointer-events-none"
                        />
                      )}
                    </AnimatePresence>

                    {/* Step Node */}
                    <motion.div 
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shrink-0 relative z-10 border-4 shadow-xl transition-all duration-500 overflow-hidden ${
                         isActive 
                           ? 'bg-brand-primary border-white text-brand-darkest scale-110 shadow-[0_0_20px_rgba(199,211,79,0.6)]' 
                           : isCompleted 
                              ? 'bg-brand-darkest border-brand-darkest text-white' 
                              : 'bg-gray-200 border-white text-gray-400'
                      }`}
                    >
                       <AnimatePresence mode="wait">
                         {isCompleted ? (
                           <motion.div
                             key="check"
                             initial={{ scale: 0.5, opacity: 0 }}
                             animate={{ scale: 1, opacity: 1 }}
                             className="text-brand-primary"
                           >
                             <Check strokeWidth={4} size={20} />
                           </motion.div>
                         ) : (
                           <motion.span 
                             key="number"
                             initial={{ scale: 0.5, opacity: 0 }}
                             animate={{ scale: 1, opacity: 1 }}
                             className={isActive ? 'animate-pulse' : ''}
                           >
                             {index + 1}
                           </motion.span>
                         )}
                       </AnimatePresence>
                    </motion.div>

                    {/* Step Content */}
                    <motion.div 
                      className="mt-2 relative z-10"
                      animate={{ opacity: isActive || isCompleted ? 1 : 0.4 }}
                    >
                      <h3 className={`text-2xl font-black mb-2 transition-colors duration-300 ${isActive ? 'text-brand-darkest' : 'text-brand-dark/70'}`}>
                        {step.title}
                      </h3>
                      <p className={`font-medium leading-relaxed max-w-sm transition-colors duration-300 ${isActive ? 'text-brand-dark/90' : 'text-brand-dark/50'}`}>
                        {step.desc}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Payment Card */}
        <div className="flex-1 w-full max-w-md mx-auto lg:mx-0 py-8 relative">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-white relative overflow-hidden group"
          >
            {/* Animated card background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none transition-transform duration-700 group-hover:scale-150" />
            
            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-secondary to-brand-primary" />
            
            <h3 className="text-2xl font-black text-brand-darkest mb-8 text-center relative z-10">Scan & Pay ₹99</h3>
            
            {/* Clean QR Mockup */}
            <div className="bg-white rounded-3xl p-4 mb-8 mx-auto w-56 md:w-64 aspect-square flex items-center justify-center border border-black/5 shadow-xl relative cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 relative z-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-transparent rounded-3xl opacity-0 hover:opacity-100 transition-opacity" />
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=upi://pay?pa=mock@upi&pn=ShopifyCourse&am=99&cu=INR" 
                alt="Payment QR Code" 
                className="w-full h-full mix-blend-darken rounded-2xl relative z-10" 
              />
            </div>

            <p className="text-sm font-bold text-center text-brand-dark/60 mb-6 uppercase tracking-wider relative z-10">
              Pay ₹99 via UPI to confirm
            </p>

            <motion.a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="relative group flex flex-col items-center justify-center w-full bg-[#25D366] text-white text-lg font-black px-6 py-5 rounded-2xl z-10"
            >
              {/* Button Glow Drop Shadow */}
              <div className="absolute -inset-2 bg-[#25D366]/40 blur-lg rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <span className="relative flex items-center gap-2 drop-shadow-md">
                I HAVE PAID → WHATSAPP
              </span>
            </motion.a>

            <p className="text-xs text-center text-brand-dark/50 font-medium mt-6 leading-relaxed relative z-10 max-w-[250px] mx-auto">
              After payment, send screenshot on WhatsApp to get access instantly.
            </p>
            
            <div className="mt-8 flex justify-center items-center gap-6 opacity-40 grayscale hover:grayscale-0 transition-all duration-500 relative z-10">
               {/* Using reliable SVG data URLs or text fallbacks for icons since direct Wikimedia links sometimes block hotlinking */}
               <span className="font-bold text-brand-darkest text-sm tracking-widest uppercase">UPI</span>
               <span className="w-1.5 h-1.5 rounded-full bg-brand-dark/30" />
               <span className="font-bold text-brand-darkest text-sm tracking-widest uppercase">CARDS</span>
               <span className="w-1.5 h-1.5 rounded-full bg-brand-dark/30" />
               <span className="font-bold text-brand-darkest text-sm tracking-widest uppercase">NETBANK</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
