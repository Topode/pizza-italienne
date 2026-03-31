import React from 'react';

const specialites = [
  { name: 'Italienne', desc: 'Tomate, emmental, viande hachée bœuf, oignons verts, tranches de tomate, crème fraîche, olives', p33: '13€', p40: '16€' },
  { name: 'Reine', desc: 'Tomate, emmental, jambon (épaule), champignons, olives', p33: '12€', p40: '15€' },
  { name: 'Roma', desc: 'Tomate, emmental, jambon (épaule), oignons, olives', p33: '10€', p40: '13€' },
  { name: 'Royale', desc: 'Tomate, emmental, jambon, champignons, cœurs d\'artichaut, œuf, olives', p33: '13€', p40: '16€' },
  { name: 'Campagnarde', desc: 'Tomate, emmental, lardons fumés, pommes de terre, crème fraîche, olives', p33: '13€', p40: '16€' },
  { name: 'Paysanne', desc: 'Tomate, emmental, lardons fumés, oignons, poivrons, olives', p33: '12€', p40: '15€' },
  { name: 'Lorraine', desc: 'Lardons, emmental, oignons, crème fraîche, origan, chèvre, olives', p33: '13€', p40: '16€' },
  { name: 'Créole', desc: 'Tomate, emmental, saucisses fumées, oignons, gros piments, achard de légumes, olives', p33: '12€', p40: '15€' },
  { name: 'Charcutière', desc: 'Tomate, emmental, boudin noir, oignons, lardons, crème fraîche, pommes, olives', p33: '13€', p40: '16€' },
  { name: 'Venezia', desc: 'Tomate, emmental, chorizo, oignons, poivrons, olives', p33: '12€', p40: '15€' },
  { name: 'Calzone', desc: 'Tomate, emmental, jambon, champignons, œuf, crème fraîche, persillade', p33: '13€', p40: '16€' },
  { name: 'Orientale', desc: 'Tomate, emmental, merguez (100% mouton), oignons, poivrons, feuilles de menthe, olives', p33: '12€', p40: '15€' },
  { name: 'Basquaise', desc: 'Tomate, emmental, jambon cru, oignons, bleu d\'auvergne, champignons, frais, olives', p33: '13€', p40: '16€' },
  { name: 'La Fournaise', desc: 'Dakatine pimentée, saucisses fumées, oignons, pommes de terre, crème fraîche, gros piment, emmental, olives', p33: '13€', p40: '16€', new: true }
];

const poulet = [
  { name: 'Périgourdine', desc: 'Tomate, emmental, poireau, oignons, magret de canard, crème, olives et noix', p33: '15€', p40: '18€', new: true },
  { name: 'Mascareigne', desc: 'Tomate, emmental, poulet au combava, oignons, crème fraîche, olives', p33: '13€', p40: '16€' },
  { name: 'Hawaïenne', desc: 'Tomate, emmental, poulet, ananas frais, oignons, poivron rouge, olives', p33: '13€', p40: '16€' },
  { name: 'Indiana', desc: 'Tomate, emmental, poulet massalé, chouchou, oignons, crème fraîche, olives', p33: '13€', p40: '16€' },
  { name: 'Chinoise', desc: 'Tomate, emmental, sarcives de volaille, oignons, champignons noirs, germes de soja, olives', p33: '13€', p40: '16€' },
  { name: 'Dakatine', desc: 'Dakatine, sarcives de volaille, oignons, pommes de terre, crème fraîche, gros piments, olives', p33: '13€', p40: '16€' },
  { name: 'Gourmande', desc: 'Sarcives de volaille, oignons, noix, mozzarella, crème fraîche, tranches de tomate, olives', p33: '13€', p40: '16€' },
  { name: 'New Delhi', desc: 'Tomate, emmental, poulet au curry, oignons, crème fraîche, poivrons, olives', p33: '13€', p40: '16€' }
];

const mer = [
  { name: 'Océane', desc: 'Thon, oignons, achard, crème fraîche, citron, gros piment, emmental, olives', p33: '14€', p40: '17€' },
  { name: 'Coquille', desc: 'Tomate, emmental, moules, crevettes, crème fraîche, persillade, olives', p33: '14€', p40: '17€' },
  { name: 'Pêcheur', desc: 'Tomate, emmental, saumon fumé, crème fraîche, tranches de citron, olives', p33: '13€', p40: '16€' },
  { name: 'Marina', desc: 'Tomate, emmental, marlin fumé, crevettes, crème fraîche, baies roses, citron, persillade, olives', p33: '15€', p40: '18€' },
  { name: 'Noix de St-Jacques', desc: 'Tomate, emmental, noix de St-Jacques, persillade, courgettes, mozzarella, crème fraîche, olives', p33: '15€', p40: '18€' },
  { name: 'Napolitaine', desc: 'Tomate, emmental, anchois, câpres, oignons, olives', p33: '11€', p40: '14€' },
  { name: 'Beach', desc: 'Saumon fumé, emmental, crème fraîche, citron, origan, basilic, olives', p33: '13€', p40: '16€' },
  { name: 'Calabraise', desc: 'Tomate, emmental, thon, oignons, câpres, crème fraîche, olives', p33: '12€', p40: '15€' }
];

const fromage = [
  { name: 'Jardinière', desc: 'Tomate, emmental, oignons, courgettes, aubergines, olives', p33: '12€', p40: '15€' },
  { name: 'Végétarienne', desc: 'Tomate, emmental, champignons, cœurs d\'artichaut, oignons, poivrons, olives', p33: '12€', p40: '15€' },
  { name: '4 Fromages', desc: 'Tomate, emmental, chèvre, roquefort, mozzarella, olives', p33: '13€', p40: '16€' },
  { name: 'Marguerite', desc: 'Tomate, emmental, olives', p33: '9€', p40: '12€' },
  { name: 'Biquette', desc: 'Oignons, courgettes, tranches de tomate, chèvre, miel, crème fraîche, sésame, noix, olives', p33: '13€', p40: '16€' },
  { name: 'Pesto', desc: 'Oignons, courgettes, tranches de tomate, mozza, champignons de Paris frais, pesto, crème fraîche, olives', p33: '14€', p40: '17€', new: true }
];

const MenuItem = ({ item }) => (
  <div className="flex flex-col border-b border-surfaceHover py-4 group hover:bg-surface/50 transition-colors px-4 -mx-4 rounded-xl">
    <div className="flex justify-between items-baseline mb-1">
      <h4 className="font-sans font-bold text-lg text-textMain flex items-center gap-3">
        {item.name}
        {item.new && <span className="text-[10px] uppercase font-mono bg-primary text-background px-2 py-0.5 rounded-sm font-bold tracking-wider">Nouveau</span>}
      </h4>
      <div className="flex font-mono text-sm tracking-widest text-primary gap-6">
        <span>{item.p33}</span>
        <span>{item.p40}</span>
      </div>
    </div>
    <p className="text-textMuted text-sm font-mono leading-relaxed pr-16">{item.desc}</p>
  </div>
);

const MenuSection = ({ title, items, badge }) => (
  <div className="mb-16">
    <div className="flex justify-between items-end border-b-2 border-primary/20 pb-4 mb-6">
      <h3 className="font-drama italic text-3xl md:text-4xl text-textMain capitalize">{title}</h3>
      {badge && <span className="text-[10px] md:text-xs font-mono text-primary rotate-90 md:rotate-0 tracking-widest">{badge}</span>}
      <div className="hidden md:flex font-mono text-xs text-textMuted gap-6 pb-1">
        <span>33cm</span>
        <span>40cm</span>
      </div>
    </div>
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-12">
      {items.map((item, i) => <MenuItem key={i} item={item} />)}
    </div>
  </div>
);

export default function Menu() {
  return (
    <section id="menu" className="w-full pt-12 pb-32 px-6 md:px-16 max-w-7xl mx-auto z-20 relative">
      <div className="text-center mb-24">
        <h2 className="font-sans text-5xl md:text-7xl font-bold tracking-tight mb-4">La Carte</h2>
        <p className="font-mono text-primary text-sm uppercase tracking-widest">Création et fabrication artisanale</p>
      </div>
      
      <MenuSection title="Nos Spécialités à la Viande" items={specialites} />
      <MenuSection title="Nos Produits au Poulet" items={poulet} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12">
        <div className="w-full"><MenuSection title="Nos Produits de la Mer" items={mer} /></div>
        <div className="w-full"><MenuSection title="Légumes et Fromage" items={fromage} /></div>
      </div>
      
      <div className="mt-16 bg-surface p-8 rounded-3xl border border-surfaceHover grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-center md:text-left shadow-2xl">
        <div>
          <h4 className="font-sans font-bold text-2xl mb-2">Boissons</h4>
          <p className="font-mono text-textMuted text-sm mb-4">Petite : 2,50€ • Grande : 4,00€<br/>Bière : 2,50€ • Desperados : 3,80€ • Bt. de vin : 12,00€</p>
          <span className="text-xs text-primary/50 block">L'alcool ne peut être servi qu'en accompagnement.</span>
        </div>
        <div className="flex justify-center md:justify-end">
          <a href="tel:0692877523" className="btn-magnetic bg-primary text-background px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm flex items-center gap-3">
            Passer Commande
          </a>
        </div>
      </div>
    </section>
  );
}
