import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const container = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.reveal-text, .reveal-btn', {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.2
      });
    }, container);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-[100dvh] w-full flex items-end pb-24 px-8 md:px-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/headerpizza.png" 
          alt="La pizzeria L'Italienne" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-start gap-4">
        <div className="space-y-1">
          <h1 className="reveal-text font-sans font-bold text-4xl md:text-6xl text-white tracking-tight leading-none uppercase drop-shadow-md">
            L'authenticité d'une vraie
          </h1>
          <h2 className="reveal-text font-drama italic text-6xl md:text-[8rem] text-primary leading-[0.85] tracking-tight pr-4 drop-shadow-lg drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
            Pizza Artisanale.
          </h2>
        </div>
        
        <p className="reveal-text text-white/90 max-w-md font-mono text-sm leading-relaxed tracking-wide mt-4 drop-shadow-md">
          48, Allée des Topazes • BELLEPIERRE.<br/>
          Une ambiance chaleureuse et conviviale. Ouvert 6J/7.
        </p>

        <a href="tel:0692877523" className="reveal-btn mt-6 btn-magnetic bg-primary text-white hover:bg-primaryHover px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm flex items-center gap-3 shadow-xl">
          Commander au 0692 87 75 23
        </a>
      </div>
    </section>
  );
}
