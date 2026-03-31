import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.split-word');
      
      gsap.from(words, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const statement1 = "Notre philosophie est simple :".split(' ');
  const statement2 = "Une pizzeria sympathique, généreuse et authentique.".split(' ');

  return (
    <section ref={sectionRef} className="relative py-32 px-5 md:px-16 w-full overflow-hidden flex flex-col items-center justify-center text-center my-12 bg-surface">
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="/photoresto3.png" 
          alt="Ambiance de la pizzeria" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto space-y-12 bg-white/90 p-8 md:p-16 rounded-[3rem] backdrop-blur-sm shadow-2xl border border-slate">
        <p className="font-mono text-sm md:text-base text-textMuted uppercase tracking-widest leading-loose">
          {statement1.map((word, i) => (
            <span key={'w1'+i} className="split-word inline-block mr-[0.5em]">{word}</span>
          ))}
        </p>
        <h2 className="font-drama italic text-3xl md:text-5xl lg:text-6xl text-textMain leading-[1.2]">
          {statement2.map((word, i) => {
            const lowerWord = word.toLowerCase();
            const isHighlight = lowerWord.includes('sympathique') || lowerWord.includes('généreuse');
            return (
              <span key={'w2'+i} className={`split-word inline-block mr-[0.3em] ${isHighlight ? 'text-secondary' : ''} ${lowerWord.includes('authentique') ? 'text-primary' : ''}`}>
                {word}
              </span>
            );
          })}
        </h2>
      </div>
    </section>
  );
}
