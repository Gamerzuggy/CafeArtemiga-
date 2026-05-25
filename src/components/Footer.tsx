import { Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-almond/30 bg-cream-dark/30 py-20 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-10 mb-20">
          <div className="md:col-span-2">
            <a href="#" className="font-serif text-2xl tracking-[.12em] text-espresso">
              ARTEMIGA
            </a>
            <p className="text-xs font-light text-espresso-muted mt-5 max-w-sm leading-relaxed">
              Café y pan del diario, hecho con propósito. Conectamos los sabores de Veracruz y Oaxaca con el pulso urbano de la Ciudad de México.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <a href="#" className="w-10 h-10 rounded-full border border-almond/50 flex items-center justify-center text-espresso-muted hover:text-terracotta hover:border-terracotta transition-all duration-300" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-almond/50 flex items-center justify-center text-espresso-muted hover:text-terracotta hover:border-terracotta transition-all duration-300" aria-label="Twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[.25em] text-espresso-light mb-6">Explorar</h4>
            <ul className="space-y-3">
              {['Menú', 'Sedes', 'Sobre nosotros', 'Contacto'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs font-light text-espresso-muted hover:text-espresso transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[.25em] text-espresso-light mb-6">Contacto</h4>
            <ul className="space-y-3">
              <li><a href="mailto:hola@artemiga.com" className="text-xs font-light text-espresso-muted hover:text-espresso transition-colors">hola@artemiga.com</a></li>
              <li><a href="#" className="text-xs font-light text-espresso-muted hover:text-espresso transition-colors">Prensa</a></li>
              <li><a href="#" className="text-xs font-light text-espresso-muted hover:text-espresso transition-colors">Bolsa de trabajo</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-almond/20 gap-6">
          <p className="text-[10px] uppercase tracking-widest text-espresso-faint/60 italic">© 2026 Artemiga Café S.A. de C.V.</p>
          <div className="flex gap-8">
            <a href="#" className="text-[9px] uppercase tracking-[.2em] text-espresso-faint/60 hover:text-espresso transition-colors">Privacidad</a>
            <a href="#" className="text-[9px] uppercase tracking-[.2em] text-espresso-faint/60 hover:text-espresso transition-colors">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
