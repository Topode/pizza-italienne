import React from 'react';
import { PhoneCall, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-secondary text-white/90 pt-24 pb-12 px-8 md:px-16 rounded-t-[4rem] flex flex-col items-center">
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 mb-16">
        
        <div className="space-y-6 flex flex-col items-start text-left">
          <span className="font-sans font-bold text-3xl tracking-tight text-white whitespace-nowrap">L'Italienne</span>
          <p className="font-mono text-sm leading-relaxed max-w-sm">
            Création et fabrication artisanale.<br/>
            Savourez l'authenticité d'une pizza parfaitement cuite au cœur de Bellepierre.
          </p>
          <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full border border-white/20">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400"></span>
            </span>
            <span className="font-mono text-xs text-white">Four Allumé</span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <PhoneCall className="w-5 h-5 text-white/70 shrink-0 mt-0.5" />
            <div>
              <p className="font-sans font-bold text-white mb-1">Commandes</p>
              <a href="tel:0692877523" className="block font-mono text-sm hover:text-white transition-colors">0692 87 75 23</a>
              <a href="tel:0262298036" className="block font-mono text-sm hover:text-white transition-colors">0262 29 80 36</a>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-white/70 shrink-0 mt-0.5" />
            <div>
              <p className="font-sans font-bold text-white mb-1">Adresse</p>
              <p className="font-mono text-sm">48, Allée des Topazes<br/>BELLEPIERRE</p>
            </div>
          </div>
          <div className="flex items-start gap-3 mt-4">
            <Clock className="w-5 h-5 text-white/70 shrink-0 mt-0.5" />
            <div>
              <p className="font-sans font-bold text-white mb-1">Horaires</p>
              <p className="font-mono text-sm">De 17h30 à 22h00<br/>Ouvert 6J / 7J<br/><span className="text-white/60">Fermé le dimanche</span></p>
            </div>
          </div>
        </div>

      </div>

      <div className="w-full max-w-7xl border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono">
        <p>© {new Date().getFullYear()} Pizza L'Italienne. Tous droits réservés.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
          <a href="https://facebook.com" className="hover:text-white transition-colors">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
