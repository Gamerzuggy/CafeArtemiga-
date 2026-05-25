import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-[72px]">
      <div className="relative h-[90vh] min-h-[600px] overflow-hidden rounded-b-[2.5rem]">
        {/* Base Image Fallback */}
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&h=1080&fit=crop&q=85"
          alt="Espresso Artemiga — Café de especialidad CDMX" 
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
        />

        {/* Video Overlay with higher visibility */}
        <video 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-soft-light saturate-[1.1] contrast-[1.1] brightness-[0.95]" 
          autoPlay 
          muted 
          loop 
          playsInline
          style={{ zIndex: 1 }}
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-barista-making-a-coffee-art-on-a-cappuccino-cup-2815-large.mp4" type="video/mp4" />
        </video>

        {/* Steam Effect */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <div className="absolute w-[50px] h-[120px] bottom-[38%] left-[46%] animate-[steamDrift_5.5s_ease-out_infinite] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.22),transparent_70%)] blur-[6px]" />
          <div className="absolute w-[40px] h-[100px] bottom-[40%] left-[50%] animate-[steamDrift_6.5s_ease-out_infinite] delay-[1.2s] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.22),transparent_70%)] blur-[6px]" />
          <div className="absolute w-[60px] h-[140px] bottom-[42%] left-[48%] animate-[steamDrift_5s_ease-out_infinite] delay-[2.4s] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.22),transparent_70%)] blur-[6px]" />
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-espresso/15 to-transparent z-[3]" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/25 via-transparent to-transparent z-[3]" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-16 lg:pb-24 px-6 lg:px-10">
          <div className="max-w-[1400px] mx-auto w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <div className="mb-6">
                <span className="inline-flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[.35em] text-cream/45 border border-cream/[.12] px-5 py-2.5 rounded-full bg-white/[.04] backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta shadow-[0_0_8px_rgba(194,78,49,.5)]" />
                  Café de Especialidad · CDMX
                </span>
              </div>
              
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium leading-[.92] tracking-tight text-cream mb-6">
                Tu café<br />
                <span className="italic font-normal text-cream/40">del día</span>
              </h1>
              
              <p className="text-sm md:text-base font-light text-cream/40 max-w-lg leading-relaxed mb-10">
                Café y pan del diario, hecho con propósito. Más que una rutina, un ritual de pertenencia en el corazón de la ciudad.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#nosotros" 
                  className="group inline-flex items-center gap-2.5 bg-terracotta hover:bg-terracotta-dark text-cream text-[11px] font-medium uppercase tracking-[.18em] px-9 py-4 rounded-full transition-all duration-300"
                >
                  Conócenos 
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#sedes" 
                  className="inline-flex items-center gap-2.5 bg-white/[.07] border border-white/[.1] text-cream/65 hover:text-cream hover:bg-white/[.12] text-[11px] font-medium uppercase tracking-[.18em] px-9 py-4 rounded-full transition-all duration-300"
                >
                  Ver sedes
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
