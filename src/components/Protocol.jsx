import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Card = ({ step, title, desc, children }) => (
  <div className="protocol-card sticky top-0 h-screen w-full flex items-center justify-center p-4 md:p-8">
    <div className="bg-surface rounded-[3rem] p-8 md:p-16 w-full max-w-5xl h-[70vh] border border-surfaceHover shadow-2xl flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
      <div className="flex-1 flex justify-center items-center relative w-full h-full min-h-[50%] md:min-h-full">
        {children}
      </div>
      <div className="flex-1 space-y-6 relative z-10 text-center md:text-left">
        <span className="font-mono text-primary text-lg md:text-xl tracking-widest block uppercase">Step {step}</span>
        <h3 className="font-sans font-bold text-3xl md:text-5xl tracking-tight">{title}</h3>
        <p className="text-textMuted font-mono leading-relaxed text-sm md:text-base md:max-w-md mx-auto md:mx-0">{desc}</p>
      </div>
    </div>
  </div>
);

export default function Protocol() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card .bg-surface');
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          const nextCard = cards[i + 1].closest('.protocol-card');
          gsap.to(card, {
            scale: 0.9,
            filter: 'blur(20px)',
            opacity: 0.5,
            scrollTrigger: {
              trigger: nextCard,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            }
          });
        }
      });

      // Internal animations
      gsap.to('.anim-rotate', { rotation: 360, repeat: -1, duration: 25, ease: 'none' });
      gsap.to('.anim-laser', { y: '160px', repeat: -1, yoyo: true, duration: 1.5, ease: 'sine.inOut' });
      gsap.to('.anim-pulse', { scale: 1.3, opacity: 0.3, repeat: -1, yoyo: true, duration: 1.2, ease: 'power1.inOut' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="protocol" className="relative w-full pb-24 text-textMain overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="/photoresto1.png" 
          alt="Garniture et Four" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background mix-blend-multiply"></div>
      </div>
      <Card step="01" title="La Pâte" desc="Pétrie chaque jour avec une farine sélectionnée, elle repose longuement pour garantir légèreté et saveur incomparable.">
        <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
          <svg className="anim-rotate w-full h-full text-primary/30" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="50" cy="50" r="45" strokeDasharray="4 6" />
            <circle cx="50" cy="50" r="30" strokeDasharray="10 5" strokeWidth="2" />
            <circle cx="50" cy="50" r="15" fill="currentColor" fillOpacity="0.1" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-overlay rounded-full blur-md"></div>
        </div>
      </Card>

      <Card step="02" title="La Garniture" desc="Une rigoureuse sélection de produits locaux et frais. Des recettes équilibrées respectant le savoir-faire traditionnel.">
        <div className="relative w-48 h-48 md:w-64 md:h-64 border border-surfaceHover rounded-2xl overflow-hidden bg-background">
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-1 p-2 opacity-20">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="bg-primary rounded-sm"></div>
            ))}
          </div>
          <div className="anim-laser absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_15px_#C9A84C] z-10"></div>
        </div>
      </Card>

      <Card step="03" title="La Cuisson" desc="Le passage maîtrisé au four pour révéler l'authenticité : une croûte dorée, croustillante à l'extérieur, moelleuse à l'intérieur.">
        <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
          <div className="absolute w-32 h-32 md:w-40 md:h-40 rounded-full bg-primary/20 blur-2xl anim-pulse"></div>
          <svg viewBox="0 0 100 100" className="w-full h-full text-primary z-10" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 50 Q25 20, 50 50 T90 50" strokeDasharray="100" className="opacity-80 drop-shadow-[0_0_8px_rgba(201,168,76,0.8)]" />
            <path d="M10 60 Q35 90, 60 60 T90 60" strokeDasharray="100" className="opacity-40" />
            <path d="M20 40 Q40 10, 70 40 T80 40" strokeDasharray="100" className="opacity-40" />
          </svg>
        </div>
      </Card>
    </section>
  );
}
