import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function Footer() {
  const [activeModal, setActiveModal] = useState(null);

  const getModalContent = () => {
    switch(activeModal) {
      case 'privacy':
        return (
          <div className="space-y-4 text-brand-dark/80 text-sm md:text-base">
            <h2 className="text-2xl font-black text-brand-darkest mb-6">Privacy Policy</h2>
            <p>We respect your privacy.</p>
            <p>This website does not directly collect personal information such as name, phone number, or email unless you contact us via WhatsApp.</p>
            <p>Basic technical data such as IP address, browser type, and device information may be collected automatically for analytics and website performance.</p>
            <p>We do not store or process any payment information on this website. All payments are completed via UPI or QR code using third-party payment apps.</p>
            <p>We do not sell or share your data.</p>
            <p>Contact: <a href="mailto:support@yourwebsite.com" className="text-brand-primary hover:underline font-bold text-brand-darkest">support@yourwebsite.com</a></p>
          </div>
        );
      case 'terms':
        return (
          <div className="space-y-4 text-brand-dark/80 text-sm md:text-base">
            <h2 className="text-2xl font-black text-brand-darkest mb-6">Terms of Service</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Users must complete payment via UPI or QR code.</li>
              <li>Access is granted only after payment verification via WhatsApp.</li>
              <li>Users must send a valid payment screenshot.</li>
              <li>Any fake or edited screenshot will result in no access.</li>
              <li>We reserve the right to deny access in case of suspicious activity.</li>
            </ul>
          </div>
        );
      case 'refund':
        return (
          <div className="space-y-4 text-brand-dark/80 text-sm md:text-base">
            <h2 className="text-2xl font-black text-brand-darkest mb-6">Refund Policy</h2>
            <p className="font-bold text-brand-darkest">All payments are final.</p>
            <p>Since this is a digital product, no refunds will be provided after access is granted.</p>
            <p>Please ensure you understand the course before purchasing.</p>
          </div>
        );
      case 'disclaimer':
        return (
          <div className="space-y-4 text-brand-dark/80 text-sm md:text-base">
            <h2 className="text-2xl font-black text-brand-darkest mb-6">Disclaimer</h2>
            <p className="font-bold text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 mb-4 inline-block tracking-widest text-xs uppercase">Important</p>
            <p className="font-medium text-brand-darkest">We do not provide financial or investment advice.</p>
            <p>This course is focused on Shopify website development and no-code store building.</p>
            <p>All content is for educational purposes only.</p>
            <p>We do not guarantee income or results.</p>
          </div>
        );
      case 'contact':
        return (
          <div className="space-y-6 text-brand-dark/80 text-sm md:text-base text-center py-4">
            <h2 className="text-2xl font-black text-brand-darkest mb-2">Contact Support</h2>
            <p>For support, payment verification, or queries, contact us on WhatsApp.</p>
            <a 
              href="https://wa.me/919876543210?text=Hi, I need some support." 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 px-6 rounded-xl transition-all hover:-translate-y-1 mt-4 shadow-lg shadow-[#25D366]/20 w-full sm:w-auto"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
              Chat on WhatsApp
            </a>
          </div>
        );
      default:
        return null;
    }
  };

  const links = [
    { id: 'terms', label: 'Terms of Service' },
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'refund', label: 'Refund Policy' },
    { id: 'disclaimer', label: 'Disclaimer' },
    { id: 'contact', label: 'Contact Support' }
  ];

  return (
    <>
      <footer className="bg-[#0a0a0a] text-white py-12 md:py-16 relative overflow-hidden border-t border-brand-primary/20">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-[28rem] h-px bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-[28rem] h-px bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-30" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-10 md:gap-6 text-center md:text-left">
          
          {/* Left Side */}
            <div className="flex flex-col items-center md:items-start space-y-3 flex-1 md:pr-4">
              <div className="font-black text-2xl tracking-tight text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-primary animate-pulse shadow-[0_0_10px_rgba(199,211,79,0.8)]" />
                <span className="tracking-tighter">course.</span><span className="text-brand-primary tracking-tighter">qzz.io</span>
              </div>
              <p className="text-zinc-400 text-sm font-medium leading-relaxed max-w-xs">
                Learn Shopify No-Code & Build High-Converting Stores.
              </p>
            </div>
          
          {/* Center Links */}
          <div className="flex flex-wrap justify-center md:justify-center gap-x-6 gap-y-4 text-sm font-medium text-zinc-400 flex-[2]">
            {links.map((link) => (
              <button 
                key={link.id}
                onClick={() => setActiveModal(link.id)}
                className="hover:text-brand-primary transition-all duration-300 relative group flex items-center gap-1.5"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-primary rounded-full transition-all duration-300 group-hover:w-full opacity-50" />
              </button>
            ))}
          </div>

          {/* Right Side */}
          <div className="text-xs text-zinc-500 font-medium flex-1 flex md:justify-end items-center md:items-start md:text-right h-full">
            <p className="max-w-[180px] md:max-w-none">
              &copy; 2026 course.qzz.io.<br className="hidden md:block" /> All rights reserved.
            </p>
          </div>
          
        </div>
      </footer>

      {/* Modal Overlay */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" style={{ margin: 0 }}>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl md:rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-lg relative z-10 max-h-[85vh] overflow-y-auto border border-brand-primary/10"
            >
              <button 
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-brand-darkest hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
              >
                <X size={20} />
              </button>
              
              <div className="pt-2">
                {getModalContent()}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
