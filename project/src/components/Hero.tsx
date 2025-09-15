import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
  {/* Background Video */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover z-0"
  >
    <source src="videos/hero.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Overlay (Optional, for darkening and color effects) */}
  <div className="absolute inset-0 bg-black/60 z-10"></div>

  {/* Subtle animated elements using logo colors */}
  <div className="absolute inset-0 opacity-10 z-10">
    <div className="absolute top-1/4 left-1/4 w-16 h-16 sm:w-32 sm:h-32 bg-[#FFD329]/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-1/3 right-1/4 w-24 h-24 sm:w-48 sm:h-48 bg-[#C0C0C0]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
  </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            De la zgârieturi la
            <span className="block text-[#FFD329]">WOW!</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#C0C0C0] mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-2">
            Am transformat imperfecțiunile în perfecțiune. Luciu impecabil, atenție la detalii și rezultat garantat!
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
          <button className="group bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFD329]/25 hover:scale-105 flex items-center space-x-2 w-full sm:w-auto justify-center">
            <span>Ofertă Gratuită</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group border-2 border-[#FFD329] text-[#FFD329] hover:bg-[#FFD329] hover:text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 flex items-center space-x-2 w-full sm:w-auto justify-center">
            <Play className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Vezi Servicii</span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-[#C0C0C0] rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-[#C0C0C0] rounded-full mt-1 sm:mt-2 animate-pulse"></div>
        </div>
      </div>

      {/* Bottom border separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD329]/30 to-transparent"></div>
    </section>
  );
};

export default Hero;