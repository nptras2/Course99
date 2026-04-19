import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Download } from 'lucide-react';

export default function PaymentProcess() {
  const phoneNumber = "9988098805";
  const message = "I have completed payment, sharing screenshot";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // 10-minute countdown timer (resets on refresh as requested)
  const [timeLeft, setTimeLeft] = useState(10 * 60);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadQR = async () => {
    setIsDownloading(true);
    const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=upi://pay?pa=nptras2-3@okicici&pn=ShopifyCourse&am=99&cu=INR";
    
    try {
      const response = await fetch(qrUrl);
      if (!response.ok) throw new Error('Network response was not ok');
      const blob = await response.blob();
      
      // Force the blob to be image/png to ensure consistency
      const pngBlob = new Blob([blob], { type: 'image/png' });
      
      const url = window.URL.createObjectURL(pngBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'payment-qr.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("QR Download failed:", error);
      // Fallback: Open in new window if download fails (works on many mobile browsers)
      window.open(qrUrl, '_blank');
    } finally {
      // Small delay for better UX feel
      setTimeout(() => setIsDownloading(false), 800);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) return 10 * 60; // Reset to 10 mins if it hits 0
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  // Auto-play steps
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev >= 3 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { title: "Pay using UPI / QR Code", desc: "Scan the QR code below or use the UPI ID to pay ₹99 securely." },
    { title: "Take Payment Screenshot", desc: "Capture a clear screenshot of your successful transaction." },
    { title: "Send on WhatsApp", desc: "Send the screenshot to us on WhatsApp for instant verification.", showButton: true },
    { title: "Get Instant Access", desc: "Receive your Google Drive link immediately after verification." },
  ];

  return (
    <section id="payment" className="py-6 md:py-20 px-4 md:px-8 bg-brand-bg relative shrink-0 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-[-50%] pointer-events-none" />

      <div className="max-w-5xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-6 lg:gap-16 relative z-10">

        {/* Left: Animated Timeline */}
        <div className="flex-1 w-full py-2 md:py-8 order-last lg:order-first">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-brand-darkest mb-6 md:mb-12 relative inline-block">
            How to Get <span className="text-brand-teal relative z-10">Access?</span>
            <motion.div
              className="absolute -inset-2 bg-brand-primary/20 blur-xl rounded-full z-0"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </h2>

          <div className="relative pl-1 md:pl-10">
            {/* Background Line (inactive) */}
            <div className="absolute left-[19px] md:left-[58px] top-[16px] md:top-[20px] bottom-[20px] md:bottom-[30px] w-1 bg-black/10 rounded-full" />

            {/* Animated Glow Line (active) */}
            <motion.div
              className="absolute left-[19px] md:left-[58px] top-[16px] md:top-[20px] w-1 bg-gradient-to-b from-brand-primary to-brand-secondary rounded-full shadow-[0_0_10px_rgba(199,211,79,0.8)] z-0"
              initial={{ height: "0%" }}
              animate={{ height: `${(Math.min(activeStep, 3) / 3) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />

            {/* Traveling indicator dot */}
            <motion.div
              className="absolute left-[15.5px] md:left-[54.5px] w-3 h-3 bg-white border-2 border-brand-primary rounded-full shadow-[0_0_15px_rgba(199,211,79,1)] z-10"
              initial={{ top: "16px" }}
              animate={{ top: `calc(16px + ${(Math.min(activeStep, 3) / 3) * 100}% - ${Math.min(activeStep, 3) === 3 ? '12px' : '0px'})` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />

            <div className="space-y-4 md:space-y-10 relative z-20">
              {steps.map((step, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;

                return (
                  <motion.div
                    key={index}
                    className="relative flex items-center md:items-start gap-4 md:gap-7 min-h-[40px]"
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
                      className={`w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold shrink-0 relative z-10 border-[2px] md:border-[3px] shadow-sm md:shadow-xl transition-all duration-500 overflow-hidden text-sm md:text-base ${isActive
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
                      className="relative z-10 md:mt-2"
                      animate={{ opacity: isActive || isCompleted ? 1 : 0.4 }}
                    >
                      <h3 className={`text-base md:text-xl lg:text-2xl font-black transition-colors duration-300 ${isActive ? 'text-brand-darkest' : 'text-brand-dark/70'}`}>
                        {step.title}
                      </h3>
                      <p className={`hidden md:block text-sm lg:text-base font-medium leading-relaxed max-w-sm mt-2 transition-colors duration-300 ${isActive ? 'text-brand-dark/90' : 'text-brand-dark/50'}`}>
                        {step.desc}
                      </p>
                      {step.showButton && isActive && (
                        <motion.a
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex mt-3 items-center gap-2 bg-[#25D366] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#20bd5a] transition-colors shadow-lg shadow-[#25D366]/20"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
                          Send Screenshot
                        </motion.a>
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Payment Card */}
        <div className="flex-1 w-full max-w-sm lg:max-w-md mx-auto lg:mx-0 py-2 md:py-4 relative order-first lg:order-last">

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-gradient-to-br from-green-50 via-white to-yellow-50 backdrop-blur-xl rounded-[1.5rem] md:rounded-[2rem] p-4 lg:p-8 shadow-[0_15px_40px_rgba(34,197,94,0.1)] border border-white/50 relative overflow-hidden group"
          >
            {/* Animated card background glow */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-green-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none transition-transform duration-700 group-hover:scale-[1.1]" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-yellow-400/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-green-500 to-yellow-400" />

            <div className="flex flex-col items-center relative z-10 w-full">

              <div className="flex flex-col items-center mb-4 md:mb-6 pt-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-500 font-bold text-xs md:text-sm animate-pulse">🔥 Limited Time Offer</span>
                  <div className="bg-black/80 text-brand-primary px-3 py-1 rounded-lg font-mono text-sm md:text-base border border-brand-primary/20 shadow-[0_0_15px_rgba(199,211,79,0.2)]">
                    {mins.toString().padStart(2, '0')}:{secs.toString().padStart(2, '0')}
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-400 line-through text-lg">₹499</span>
                    <span className="text-green-600 font-black text-3xl">₹99</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-1">
                    Price increases to ₹499 after timer ends
                  </p>
                </div>
              </div>

              <h3 className="text-xl md:text-[24px] font-black text-brand-darkest mb-3 md:mb-6 text-center leading-tight">
                Get Instant Access <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-[#C7D34F] drop-shadow-sm">₹99</span> Only
              </h3>

              {/* Clean QR Mockup and Download */}
              <div className="flex flex-col items-center mb-3 md:mb-6 relative z-10 hover:shadow-none">
                <div className="bg-white rounded-2xl md:rounded-3xl p-2 md:p-3 mb-3 md:mb-4 mx-auto w-32 md:w-56 aspect-square flex items-center justify-center border border-green-100 shadow-[0_10px_30px_rgba(0,0,0,0.06)] md:shadow-[0_15px_40px_rgba(0,0,0,0.08)] cursor-pointer hover:shadow-[0_15px_40px_rgba(34,197,94,0.15)] hover:scale-[1.03] transition-all duration-300 relative overflow-hidden ring-1 ring-black/5 group/qr">
                  <div className="absolute inset-0 bg-gradient-to-tr from-green-400/20 to-transparent opacity-0 group-hover/qr:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <img
                    src="/qr.jpg"
                    onError={(e) => {
                      e.target.src = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=upi://pay?pa=nptras2-3@okicici&pn=ShopifyCourse&am=99&cu=INR";
                    }}
                    alt="Payment QR Code"
                    className="w-full h-full object-contain mix-blend-darken rounded-[1.2rem] relative z-10"
                  />
                </div>

                <button
                  onClick={handleDownloadQR}
                  disabled={isDownloading}
                  className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all active:scale-95 shadow-lg shadow-green-600/20 w-full sm:w-auto ${
                    isDownloading 
                      ? 'bg-green-700 text-white/70 cursor-wait' 
                      : 'bg-green-600 border border-green-700 text-white hover:bg-green-700'
                  }`}
                >
                  {isDownloading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  {isDownloading ? 'Downloading...' : 'Download QR Code'}
                </button>
              </div>

              {/* UPI Details Display */}
              <div className="flex flex-col items-center mb-4 md:mb-8 w-full">
                <div className="text-[9px] md:text-xs text-brand-dark/50 font-bold mb-1 md:mb-2 uppercase tracking-widest">Or pay manually using UPI ID</div>
                <div
                  onClick={() => {
                    navigator.clipboard.writeText("nptras2-3@okicici");
                    // Optional alert could be here
                  }}
                  className="flex items-center gap-2 md:gap-4 bg-white/60 backdrop-blur-sm border border-green-200/60 rounded-xl px-3 md:px-4 py-2 md:py-3 shadow-sm hover:bg-white hover:shadow-md hover:border-green-300 transition-all cursor-pointer group/copy w-fit"
                >
                  <span className="font-bold text-sm md:text-lg tracking-wider text-brand-darkest selection:bg-green-200">nptras2-3@okicici</span>
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-md md:rounded-lg bg-green-50 text-green-700 flex flex-col items-center justify-center group-hover/copy:bg-green-500 group-hover/copy:text-white transition-colors duration-300 border border-green-100 group-hover/copy:border-green-600 shadow-sm">
                    <svg width="12" height="12" className="md:w-[14px] md:h-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="relative group/btn flex flex-col items-center justify-center w-full bg-[#25D366] text-white text-sm md:text-lg font-black px-4 md:px-6 py-3 md:py-[18px] rounded-xl md:rounded-2xl z-10"
              >
                {/* Pulse ring outline */}
                <div className="absolute inset-0 rounded-xl md:rounded-2xl border-2 border-[#25D366] animate-ping opacity-30 origin-center" style={{ animationDuration: '2s' }} />
                {/* Hover Glow */}
                <div className="absolute -inset-2 bg-[#25D366]/40 blur-md rounded-2xl opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />

                <span className="relative flex items-center justify-center gap-2 md:gap-3 drop-shadow-sm w-full tracking-wide">
                  <svg className="w-5 h-5 md:w-[26px] md:h-[26px]" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
                  VALIDATE PAYMENT
                </span>
              </motion.a>

              <p className="text-[10px] md:text-xs text-center text-green-700 font-bold mt-4 md:mt-6 leading-relaxed relative z-10 w-full mb-2">
                ⚡ Limited seats available at this price
              </p>

              <p className="text-[9px] md:text-[10px] text-center text-zinc-500 font-medium leading-relaxed relative z-10 w-full mb-4 md:mb-6 px-4">
                After payment, send screenshot on WhatsApp to get access. Access delivered within minutes after verification.
              </p>

              {/* Trust Elements */}
              <div className="flex justify-between items-start w-full gap-2 border-t border-green-200/60 pt-3 md:pt-4 mt-1 relative z-10">
                <div className="flex flex-col items-center gap-1.5 md:gap-2 flex-1 group/trust hover:-translate-y-1 transition-transform">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600 shadow-sm border border-green-200 group-hover/trust:bg-green-100 group-hover/trust:scale-110 transition-all"><Check className="w-3 h-3 md:w-4 md:h-4" strokeWidth={3} /></div>
                  <span className="text-[8px] md:text-[10px] lg:text-[11px] font-bold text-green-900/80 text-center uppercase tracking-widest leading-tight">100% Secure<br />Payment</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 md:gap-2 flex-1 group/trust hover:-translate-y-1 transition-transform">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600 shadow-sm border border-green-200 group-hover/trust:bg-green-100 group-hover/trust:scale-110 transition-all"><Check className="w-3 h-3 md:w-4 md:h-4" strokeWidth={3} /></div>
                  <span className="text-[8px] md:text-[10px] lg:text-[11px] font-bold text-green-900/80 text-center uppercase tracking-widest leading-tight">Instant<br />Access</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 md:gap-2 flex-1 group/trust hover:-translate-y-1 transition-transform">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600 shadow-sm border border-green-200 group-hover/trust:bg-green-100 group-hover/trust:scale-110 transition-all"><Check className="w-3 h-3 md:w-4 md:h-4" strokeWidth={3} /></div>
                  <span className="text-[8px] md:text-[10px] lg:text-[11px] font-bold text-green-900/80 text-center uppercase tracking-widest leading-tight">No Hidden<br />Charges</span>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
