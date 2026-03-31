import React, { useState, useEffect, useRef } from 'react';
import { MousePointer2 } from 'lucide-react';
import gsap from 'gsap';

const ShufflerCard = () => {
  const [items, setItems] = useState([
    { id: 1, text: "Pâte pétrie sur place" },
    { id: 2, text: "Savoir-faire traditionnel" },
    { id: 3, text: "Recettes authentiques" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const newArr = [...prev];
        newArr.unshift(newArr.pop());
        return newArr;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface rounded-[2rem] p-8 border border-surfaceHover shadow-2xl relative overflow-hidden h-[320px] flex flex-col items-center justify-center hover:border-primary/20 transition-colors">
      <div className="absolute top-6 left-6">
        <h3 className="font-sans font-bold tracking-tight text-xl mb-1">Création Artisanale</h3>
        <p className="text-textMuted text-sm">Le secret de notre pâte</p>
      </div>
      <div className="relative w-full max-w-[200px] h-[120px] mt-12">
        {items.map((item, index) => {
          const isTop = index === 0;
          return (
            <div 
              key={item.id}
              className={`absolute top-0 left-0 w-full p-4 rounded-xl text-center font-mono text-sm transition-all duration-[800ms] shadow-lg
                ${isTop ? 'bg-primary text-background z-30 scale-100 translateY-0 opacity-100' : 
                  index === 1 ? 'bg-surfaceHover text-textMain z-20 scale-95 translate-y-4 opacity-80' : 
                  'bg-background border border-surfaceHover text-textMuted z-10 scale-90 translate-y-8 opacity-40'}`}
              style={{
                transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              {item.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TypewriterCard = () => {
  return (
    <div className="bg-surface rounded-[2rem] p-8 border border-surfaceHover shadow-2xl flex flex-col h-[320px] relative overflow-hidden group hover:border-primary/20 transition-colors">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-sans font-bold tracking-tight text-xl mb-1">Produits Locaux</h3>
          <p className="text-textMuted text-sm">Sélection fraîche</p>
        </div>
        <div className="flex items-center gap-2 bg-background px-3 py-1 rounded-full border border-surfaceHover">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(201,168,76,0.6)]"></span>
          <span className="font-mono text-xs text-textMuted">Live Feed</span>
        </div>
      </div>
      
      <div className="flex-1 bg-background rounded-xl p-4 font-mono text-xs text-primary/80 overflow-hidden relative border border-surfaceHover">
        <div className="absolute inset-0 p-4 leading-[1.8] overflow-hidden whitespace-pre-line opacity-90 type-container">
          {`> Initialisation...
> Vérification des stocks
> Arrivage: Légumes de saison [OK]
> Qualité: Excellente
> Origine: Circuit court
> Préparation de la mise en place...`}<span className="inline-block w-2 h-3 bg-primary/70 animate-pulse ml-1 align-middle"></span>
        </div>
      </div>
    </div>
  );
};

const SchedulerCard = () => {
  const containerRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      tl.to('.anim-cursor', { x: 74, y: 55, duration: 1, ease: 'power2.inOut' }) // Move to Tuesday
        .to('.anim-cursor', { scale: 0.85, duration: 0.1 })
        .to('.day-cell', { backgroundColor: '#C9A84C', color: '#0D0D12', duration: 0.1 })
        .to('.anim-cursor', { scale: 1, duration: 0.1 })
        .to('.anim-cursor', { x: 200, y: 130, duration: 0.8, ease: 'power2.inOut', delay: 0.5 }) // Move to Save
        .to('.anim-cursor', { opacity: 0, duration: 0.3 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-surface rounded-[2rem] p-8 border border-surfaceHover shadow-2xl relative h-[320px] overflow-hidden hover:border-primary/20 transition-colors">
      <div>
        <h3 className="font-sans font-bold tracking-tight text-xl mb-1">Ouvert 6J/7</h3>
        <p className="text-textMuted text-sm">De 17h30 à 22h00</p>
      </div>
      
      <div className="mt-8 relative z-10 font-mono">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, i) => (
            <div key={i} className={`flex items-center justify-center h-10 rounded-lg text-xs font-medium border border-surfaceHover transition-colors
              ${i < 6 ? (i===1 ? 'day-cell bg-surfaceHover text-textMain' : 'bg-surfaceHover text-textMain') : 'bg-background text-textMuted/50'}`}>
              {day}
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center bg-background rounded-lg p-3 border border-surfaceHover text-xs mt-6">
          <span className="text-textMuted">Dimanche : Fermé</span>
          <div className="bg-surface px-3 py-1 rounded text-primary transition-colors border border-surfaceHover/50">Actif</div>
        </div>
      </div>
      
      <MousePointer2 className="anim-cursor absolute top-0 left-0 w-6 h-6 text-white z-20" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} fill="#FAF8F5" stroke="#1A1A24" strokeWidth={1.5} />
    </div>
  );
};

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 md:px-16 w-full max-w-7xl mx-auto -mt-16 z-20 relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ShufflerCard />
        <TypewriterCard />
        <SchedulerCard />
      </div>
    </section>
  );
}
