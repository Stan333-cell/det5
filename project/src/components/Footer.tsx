import React from 'react';
import { Mail, MapPin, Instagram, Facebook, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-[#333333]">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Logo & Descriere */}
          <div className="sm:col-span-2 lg:col-span-2">
            <a 
              href="#home" 
              className="flex items-center space-x-3 mb-4 sm:mb-6 hover:opacity-80 transition-opacity cursor-pointer inline-flex"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center overflow-hidden">
                <img 
                  src="logo.png" 
                  alt="4DETAILING Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
            </a>
            <p className="text-[#C0C0C0] leading-relaxed mb-4 sm:mb-6 max-w-md text-sm sm:text-base">
              Serviciul premium de detailing auto din București. De la zgârieturi la WOW - transformăm imperfecțiunile în perfecțiune cu luciu impecabil și atenție la detalii.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 bg-[#333333] hover:bg-[#FFD329] rounded-lg flex items-center justify-center transition-colors group"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-[#C0C0C0] group-hover:text-black" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 bg-[#333333] hover:bg-[#FFD329] rounded-lg flex items-center justify-center transition-colors group"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-[#C0C0C0] group-hover:text-black" />
              </a>
            </div>
          </div>

          {/* Link-uri Rapide */}
          <div>
            <h4 className="text-white font-bold text-base sm:text-lg mb-4 sm:mb-6">Link-uri Rapide</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="#about" className="text-[#C0C0C0] hover:text-[#FFD329] transition-colors text-sm sm:text-base">Despre</a></li>
              <li><a href="#services" className="text-[#C0C0C0] hover:text-[#FFD329] transition-colors text-sm sm:text-base">Services</a></li>
              <li><a href="#gallery" className="text-[#C0C0C0] hover:text-[#FFD329] transition-colors text-sm sm:text-base">Galerie</a></li>
              <li><a href="#contact" className="text-[#C0C0C0] hover:text-[#FFD329] transition-colors text-sm sm:text-base">Contact</a></li>
            </ul>
          </div>

          {/* Informații Contact */}
          <div>
            <h4 className="text-white font-bold text-base sm:text-lg mb-4 sm:mb-6">Informații Contact</h4>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start space-x-2 sm:space-x-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD329] mt-0.5" />
                <div>
                  <p className="text-[#C0C0C0] text-xs sm:text-sm">Telefon</p>
                  <p className="text-white text-sm sm:text-base">0757063376</p>
                </div>
              </div>
              <div className="flex items-start space-x-2 sm:space-x-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD329] mt-0.5" />
                <div>
                  <p className="text-[#C0C0C0] text-xs sm:text-sm">Locație</p>
                  <p className="text-white text-sm sm:text-base">Str. Someș Nr. 2C, București</p>
                </div>
              </div>
              <div className="flex items-start space-x-2 sm:space-x-3">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD329] mt-0.5" />
                <div>
                  <p className="text-[#C0C0C0] text-xs sm:text-sm">Program</p>
                  <p className="text-white text-sm sm:text-base">DM pt programare</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#333333] mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-[#C0C0C0] text-xs sm:text-sm mb-4 sm:mb-0">
              © 2025 4DETAILING. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 text-xs sm:text-sm">
              <a href="#" className="text-[#C0C0C0] hover:text-[#FFD329] transition-colors text-center sm:text-left">Politica de Confidențialitate</a>
              <a href="#" className="text-[#C0C0C0] hover:text-[#FFD329] transition-colors text-center sm:text-left">Termeni și Condiții</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;