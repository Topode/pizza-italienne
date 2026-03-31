import { useEffect, useState } from 'react';
import { PhoneCall } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-full px-6 py-3 flex items-center justify-between gap-8 md:gap-16
      ${scrolled ? 'bg-surface/90 backdrop-blur-xl border border-slate text-textMain shadow-lg' : 'bg-transparent text-white drop-shadow-md'}`}>
      <span className="font-sans font-bold text-xl tracking-tight whitespace-nowrap">L'Italienne</span>
      
      <div className="hidden md:flex items-center gap-8 font-mono text-sm tracking-wide">
        <a href="#features" className="hover:-translate-y-[1px] hover:text-primary transition-transform">L'Atelier</a>
        <a href="#menu" className="hover:-translate-y-[1px] hover:text-primary transition-transform">Le Menu</a>
        <a href="#protocol" className="hover:-translate-y-[1px] hover:text-primary transition-transform">Le Processus</a>
      </div>

      <a href="tel:0692877523" className="btn-magnetic bg-primary text-white px-5 py-2 rounded-full font-semibold text-sm flex items-center gap-2 shadow-md">
        <PhoneCall size={16} />
        <span>Commander</span>
      </a>
    </nav>
  );
}
