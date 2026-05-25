import { motion } from 'motion/react';
import { LOCATIONS } from '../data';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

export default function Branches() {
  return (
    <section id="sedes" className="py-24 lg:py-36 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="text-[10px] font-medium uppercase tracking-[.3em] text-terracotta/70 mb-3 block">Nuestros Espacios</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-espresso">
              Sedes <span className="italic text-espresso-muted font-normal">Artemiga</span>
            </h2>
          </div>
          <p className="text-sm font-light text-espresso-faint max-w-sm leading-relaxed">
            Cada sede tiene su propia alma, pero todas comparten el mismo propósito de apapacho.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LOCATIONS.map((loc, idx) => (
            <motion.article 
              key={loc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group rounded-2xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={loc.image} 
                  alt={loc.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                  <span className="text-[9px] font-medium uppercase tracking-[.25em] text-cream/80 bg-espresso/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                    0{idx + 1}
                  </span>
                </div>
              </div>
              
              <div className="p-7">
                <h3 className="font-serif text-xl text-espresso mb-4">{loc.name}</h3>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={14} className="text-terracotta shrink-0 mt-0.5" />
                    <p className="text-[11px] text-espresso-muted leading-relaxed">{loc.address}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock size={14} className="text-terracotta shrink-0 mt-0.5" />
                    <p className="text-[11px] text-espresso-muted">{loc.hours}</p>
                  </div>
                </div>

                <a 
                  href="#" 
                  className="inline-flex items-center gap-2 bg-terracotta text-cream text-[10px] font-medium uppercase tracking-widest px-6 py-3 rounded-xl w-full justify-center transition-all hover:bg-terracotta-dark shadow-lg shadow-terracotta/10"
                >
                  Ver detalles <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
