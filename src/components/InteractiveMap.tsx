import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation, ArrowRight, Map as MapIcon } from 'lucide-react';
import { LOCATIONS } from '../data';
import { Location } from '../types';

export default function InteractiveMap() {
  const [activeLocation, setActiveLocation] = useState<Location | null>(null);

  return (
    <section className="py-24 lg:py-36 px-6 lg:px-10 bg-cream-muted/30 relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')]" />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="text-[10px] font-medium uppercase tracking-[.3em] text-terracotta/70 mb-3 block">Encuéntranos</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-espresso mb-6">
            Tu ritual <span className="italic text-espresso-muted">más cercano</span>
          </h2>
          <p className="text-sm font-light text-espresso-faint max-w-md mx-auto leading-relaxed">
            Explora nuestras sedes en la Ciudad de México y descubre un espacio diseñado para tu bienestar.
          </p>
        </motion.div>

        <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full bg-cream-dark/50 rounded-[2.5rem] border border-almond/30 overflow-hidden shadow-2xl">
          {/* Abstract Map Grid */}
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(rgba(45,27,20,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(45,27,20,.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          
          {/* Map Headings */}
          <div className="absolute top-8 left-10 flex items-center gap-3 opacity-40">
            <MapIcon size={16} className="text-espresso-muted" />
            <span className="text-[10px] font-medium uppercase tracking-[.25em] text-espresso">DISTRITO CDMX</span>
          </div>

          {/* Map Graphic (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet">
            <g opacity="0.1">
              <path d="M300,200 L440,180 L480,220 L460,300 L400,340 L320,320 L280,260Z" fill="none" stroke="currentColor" className="text-espresso" strokeWidth="1" />
              <path d="M440,180 L580,170 L620,210 L600,280 L540,310 L480,280 L460,220Z" fill="none" stroke="currentColor" className="text-espresso" strokeWidth="1" />
              <path d="M280,260 L320,320 L300,400 L360,440 L340,500 L260,480 L220,420 L200,340Z" fill="none" stroke="currentColor" className="text-espresso" strokeWidth="1" />
              <path d="M320,320 L400,340 L480,280 L540,310 L520,390 L450,420 L360,440 L300,400Z" fill="none" stroke="currentColor" className="text-espresso" strokeWidth="1" />
              <path d="M540,310 L600,280 L680,300 L700,380 L660,440 L580,450 L520,390Z" fill="none" stroke="currentColor" className="text-espresso" strokeWidth="1" />
            </g>
            {/* Connections */}
            <g opacity="0.15">
              <line x1="400" y1="300" x2="550" y2="280" stroke="currentColor" strokeWidth="1" strokeDasharray="6,6" className="text-terracotta" />
              <line x1="550" y1="280" x2="650" y2="320" stroke="currentColor" strokeWidth="1" strokeDasharray="6,6" className="text-terracotta" />
              <line x1="400" y1="300" x2="440" y2="450" stroke="currentColor" strokeWidth="1" strokeDasharray="6,6" className="text-terracotta" />
            </g>
          </svg>

          {/* Interactive Markers */}
          {LOCATIONS.map((loc) => (
            <div 
              key={loc.id}
              className="absolute z-20 group cursor-pointer"
              style={{ top: `${loc.coords.y}%`, left: `${loc.coords.x}%` }}
              onMouseEnter={() => setActiveLocation(loc)}
              onMouseLeave={() => setActiveLocation(null)}
              onClick={() => setActiveLocation(loc)}
            >
              <div className="relative group">
                {/* Intense Ripple Layers */}
                <div className="absolute top-1/2 left-1/2 w-8 h-8 rounded-full bg-terracotta/30 animate-ripple" />
                <div className="absolute top-1/2 left-1/2 w-8 h-8 rounded-full bg-terracotta/20 animate-ripple-delayed" />
                
                <div className="absolute -inset-4 bg-terracotta/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="w-4 h-4 rounded-full bg-terracotta border-2 border-white relative z-20 group-hover:scale-150 transition-transform duration-500 shadow-[0_0_15px_rgba(194,78,49,0.4)]" />
                
                {/* Enhanced Label Visibility */}
                <div className="absolute left-8 top-1/2 -translate-y-1/2 whitespace-nowrap z-20 opacity-100 transition-all duration-300">
                  <p className="text-[10px] sm:text-[11px] font-semibold text-espresso bg-white/80 backdrop-blur-md px-3 py-1 rounded-full border border-almond/50 group-hover:bg-terracotta group-hover:text-white group-hover:border-white transition-all">
                    {loc.name}
                  </p>
                </div>

                {/* Popover Card */}
                <AnimatePresence>
                  {activeLocation?.id === loc.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute left-8 top-full mt-4 w-72 bg-white rounded-2xl p-0 overflow-hidden shadow-2xl z-50 origin-top-left"
                    >
                      <div className="h-28 relative overflow-hidden">
                        <img src={loc.image} alt={loc.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <h3 className="absolute bottom-3 left-4 text-white font-serif text-lg">{loc.name}</h3>
                      </div>
                      <div className="p-5">
                        <p className="text-[11px] text-espresso-muted mb-1">{loc.address}</p>
                        <p className="text-[10px] text-espresso-faint mb-5">{loc.hours}</p>
                        <a 
                          href="#" 
                          className="inline-flex items-center gap-2 bg-terracotta text-cream text-[10px] font-medium uppercase tracking-widest px-5 py-3 rounded-xl w-full justify-center transition-colors hover:bg-terracotta-dark"
                        >
                          Cómo llegar <ArrowRight size={12} />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}

          {/* Compass Detail */}
          <div className="absolute bottom-8 right-10 flex flex-col items-center gap-1 opacity-20">
            <Navigation size={18} className="text-almond" />
            <span className="text-[8px] font-medium tracking-widest text-cream">N</span>
          </div>
        </div>
      </div>
    </section>
  );
}
