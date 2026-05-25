import { motion } from 'motion/react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="nosotros" className="py-28 lg:py-40 px-6 lg:px-10 overflow-hidden">
      <div className="max-w-[1100px] mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          <motion.div variants={itemVariants} className="relative group">
            <div className="absolute -inset-4 bg-terracotta/5 rounded-3xl blur-2xl group-hover:bg-terracotta/10 transition-colors duration-700" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&h=1000&fit=crop&q=80" 
                alt="Interior Artemiga" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cream-dark p-4 rounded-2xl shadow-xl hidden md:block">
              <div className="w-full h-full border border-almond flex flex-col items-center justify-center text-center">
                <span className="font-serif text-3xl text-terracotta">100%</span>
                <span className="text-[8px] uppercase tracking-widest text-espresso-faint">Orgánico</span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="w-10 h-0.5 bg-terracotta mb-10" />
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-espresso leading-[1.05] mb-8">
              Café y pan del diario,<br />
              <span className="italic text-espresso-muted">hecho con propósito</span>
            </h2>
            <p className="text-base font-light text-espresso/60 leading-relaxed mb-6">
              En Artemiga, cada café y pan que preparamos es un <strong className="font-medium text-espresso/80">"apapacho"</strong> para tu día. Usamos granos mexicanos de Veracruz y Oaxaca, y horneamos nuestro pan fresco para que disfrutes de una pausa deliciosa y de alta calidad.
            </p>
            <p className="text-base font-light text-espresso/60 leading-relaxed mb-12">
              Nuestro servicio es <strong className="font-medium text-espresso/80">rápido, cálido y humano</strong>, porque creemos que los pequeños detalles hacen la diferencia entre una compra y una experiencia.
            </p>
            
            <div className="grid grid-cols-3 gap-8 pt-10 border-t border-almond/50">
              <div>
                <p className="font-serif text-2xl text-terracotta">100%</p>
                <p className="text-[10px] uppercase tracking-[.18em] text-espresso-faint mt-1.5 line-clamp-2">Granos mexicanos</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-terracotta">Fresco</p>
                <p className="text-[10px] uppercase tracking-[.18em] text-espresso-faint mt-1.5 line-clamp-2">Pan cada mañana</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-terracotta">4</p>
                <p className="text-[10px] uppercase tracking-[.18em] text-espresso-faint mt-1.5 line-clamp-2">Sedes en CDMX</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
