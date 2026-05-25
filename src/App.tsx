import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Branches from './components/Branches';
import InteractiveMap from './components/InteractiveMap';
import MenuSection from './components/MenuSection';
import Footer from './components/Footer';

export default function App() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="bg-cream min-h-screen selection:bg-terracotta selection:text-cream scroll-smooth">
      <Navbar />
      
      <main>
        <Hero />
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
          variants={sectionVariants}
        >
          <About />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
          variants={sectionVariants}
        >
          <Products />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
          variants={sectionVariants}
        >
          <Branches />
        </motion.div>

        <InteractiveMap />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
          variants={sectionVariants}
        >
          <MenuSection />
        </motion.div>

        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
          id="contacto"
          className="py-32 lg:py-48 px-6 lg:px-10 text-center"
        >
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-px bg-terracotta mx-auto mb-12" />
            <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-espresso mb-8">
              Ven a tu Artemiga
            </h2>
            <p className="text-base font-light text-espresso-muted leading-relaxed mb-12 max-w-sm mx-auto">
              Reserva tu espacio, pide para llevar o simplemente aparece y déjanos consentirte.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#" 
                className="inline-flex items-center gap-3 bg-terracotta hover:bg-terracotta-dark text-cream text-[11px] font-medium uppercase tracking-[.25em] px-12 py-5 rounded-full transition-all duration-300 shadow-xl shadow-terracotta/20"
              >
                Reservar mesa
              </a>
              <a 
                href="#" 
                className="inline-flex items-center gap-3 text-espresso hover:text-terracotta text-[11px] font-medium uppercase tracking-[.25em] px-12 py-5 rounded-full border border-almond transition-all duration-300"
              >
                Ver carta
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
