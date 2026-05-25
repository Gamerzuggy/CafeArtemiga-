import { motion } from 'motion/react';

export default function Products() {
  return (
    <section id="ofrecemos" className="py-20 lg:py-32 px-6 lg:px-10 bg-cream-dark/40">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="text-[10px] font-medium uppercase tracking-[.3em] text-terracotta/70 mb-3 block">Lo que ofrecemos</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-espresso">
            Calidad en cada bocado<br />
            <span className="italic text-espresso-muted font-normal">y sorbo</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="lg:col-span-7 lg:row-span-2 relative rounded-3xl overflow-hidden cursor-pointer group min-h-[400px] lg:min-h-[600px] shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=1000&h=1200&fit=crop&q=80" 
              alt="Panadería Artesanal" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-14">
              <span className="text-[10px] font-medium uppercase tracking-[.3em] text-terracotta-light mb-4">Panadería</span>
              <h3 className="font-serif text-3xl lg:text-4xl font-medium tracking-tight text-white mb-3">Croissants & Baguettes</h3>
              <p className="text-sm font-light text-white/50 max-w-md leading-relaxed">
                Mantequilla francesa, capas doradas, horneado artesanal cada mañana para garantizar frescura absoluta.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="lg:col-span-5 relative rounded-3xl overflow-hidden cursor-pointer group min-h-[280px] shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop&q=80" 
              alt="Café de Especialidad" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-10">
              <span className="text-[10px] font-medium uppercase tracking-[.3em] text-terracotta-light mb-3">Barra</span>
              <h3 className="font-serif text-2xl font-medium tracking-tight text-white mb-2">Granos de Veracruz y Oaxaca</h3>
              <p className="text-xs font-light text-white/50 leading-relaxed max-w-xs">
                Tostado artesanal y extracciones precisas de los mejores cafetales de México.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, transition: { delay: 0.1 } }}
            whileHover={{ y: -5 }}
            className="lg:col-span-5 relative rounded-3xl overflow-hidden cursor-pointer group min-h-[280px] shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&h=600&fit=crop&q=80" 
              alt="Barra de Jugos" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-10">
              <span className="text-[10px] font-medium uppercase tracking-[.3em] text-terracotta-light mb-3">Fresh</span>
              <h3 className="font-serif text-2xl font-medium tracking-tight text-white mb-2">Jugos Naturales</h3>
              <p className="text-xs font-light text-white/50 leading-relaxed max-w-xs">
                Prensados en frío, de temporada y sin una gota de azúcar añadida.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
