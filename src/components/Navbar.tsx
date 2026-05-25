import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Ofrecemos', href: '#ofrecemos' },
    { name: 'Sedes', href: '#sedes' },
    { name: 'Menú', href: '#menu' },
    { name: 'Contacto', href: '#contacto', highlight: true },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-cream/90 backdrop-blur-xl border-b border-almond/40 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between">
            <a href="#" className={`font-serif text-xl tracking-[.12em] transition-colors ${scrolled ? 'text-espresso' : 'text-cream'}`}>
              ARTEMIGA
            </a>
            
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] font-medium uppercase tracking-[.18em] transition-colors duration-200 ${
                    link.highlight 
                      ? 'text-terracotta hover:text-terracotta-dark' 
                      : scrolled ? 'text-espresso-muted hover:text-espresso' : 'text-cream/70 hover:text-cream'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <button 
              onClick={() => setIsOpen(true)}
              className={`md:hidden p-2 transition-colors ${scrolled ? 'text-espresso-muted' : 'text-cream/70'}`}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-cream/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-7"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-espresso/50 hover:text-espresso p-2"
            >
              <X size={28} />
            </button>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-serif text-3xl text-espresso/60 hover:text-terracotta transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
