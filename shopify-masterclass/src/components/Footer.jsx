export default function Footer() {
  return (
    <footer className="bg-brand-bg py-8 border-t border-black/5 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-black text-brand-darkest tracking-tight">
          SHOPIFY NO-CODE
        </div>
        
        <div className="flex items-center gap-6 text-sm font-medium text-brand-dark/60">
          <a href="#" className="hover:text-brand-dark">Terms of Service</a>
          <a href="#" className="hover:text-brand-dark">Privacy Policy</a>
          <a href="#" className="hover:text-brand-dark">Refund Policy</a>
          <a href="#" className="hover:text-brand-dark">Contact Support</a>
        </div>

        <div className="text-xs text-brand-dark/40 font-medium">
          &copy; {new Date().getFullYear()} Shopify University Learning. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
