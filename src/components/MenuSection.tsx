import { motion } from 'motion/react';
import { Coffee, Citrus, Croissant } from 'lucide-react';
import { MENU_ITEMS } from '../data';

export default function MenuSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'coffee': return <Coffee size={20} />;
      case 'croissant': return <Croissant size={20} />;
      case 'citrus': return <Citrus size={20} />;
      default: return <Coffee size={20} />;
    }
  };

  return (
    <section id="menu" className="py-24 lg:py-36 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="text-[10px] font-medium uppercase tracking-[.3em] text-terracotta/70 mb-3 block">Del Menú</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-espresso">
            Favoritos <span className="italic text-espresso-muted font-normal">de la casa</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1100px] mx-auto">
          {MENU_ITEMS.map((item, idx) => (
            <motion.div 
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, backgroundColor: 'var(--color-white)' }}
              className="group bg-cream-dark/50 border border-almond/30 rounded-3xl p-8 hover:shadow-2xl hover:border-terracotta/20 transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-terracotta/[0.08] flex items-center justify-center text-terracotta group-hover:bg-terracotta group-hover:text-cream transition-colors duration-500">
                  {getIcon(item.icon)}
                </div>
                <span className="font-serif text-xl text-espresso-light">{item.price}</span>
              </div>
              <h3 className="font-serif text-xl text-espresso mb-2">{item.name}</h3>
              <p className="text-sm font-light text-espresso-muted leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <motion.a 
            href="#" 
            whileHover={{ letterSpacing: '0.22em' }}
            className="inline-flex items-center gap-3 text-terracotta hover:text-terracotta-dark text-[11px] font-medium uppercase tracking-[.18em] transition-all"
          >
            Ver menú completo
            <span className="w-10 h-[1px] bg-terracotta/30 group-hover:bg-terracotta transition-colors" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
