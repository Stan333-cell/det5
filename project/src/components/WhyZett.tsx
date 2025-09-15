import React from 'react';
import { Shield, Leaf, Award, Users } from 'lucide-react';

const WhyZett = () => {
  const features = [
    {
      icon: Shield,
      title: 'Rezultat garantat',
      description: 'Luciu impecabil și atenție la detalii în fiecare proiect. Transformăm imperfecțiunile în perfecțiune.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Leaf,
      title: 'Ceramică avansată',
      description: 'Aplicăm ceramică pe piele și caroserie pentru protecție de lungă durată și aspect impecabil.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Users,
      title: 'Servicii complete',
      description: 'De la detailing interior/exterior la retapițare plafon și revopsit scaun șofer - totul într-un singur loc.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Award,
      title: 'Locație centrală în București',
      description: 'Str. Someș Nr. 2C, București - ușor accesibil pentru toți clienții din capitală.',
      color: 'from-orange-400 to-orange-600'
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#0F0F0F] via-[#1A1A1A] to-[#0A0A0A] relative overflow-hidden border-t border-[#333333]/50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Car detailing themed floating elements */}
        <div className="absolute top-20 left-20 w-20 h-20 bg-[#FFD329]/8 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-32 h-32 bg-[#C0C0C0]/6 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-[#FFD329]/6 rounded-full blur-xl animate-pulse delay-700"></div>
        
        {/* Subtle tire track pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255, 211, 41, 0.1) 20px, rgba(255, 211, 41, 0.1) 22px, transparent 22px, transparent 40px)`,
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 relative z-10">
            De ce <span className="text-[#FFD329]">4DETAILING?</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#C0C0C0] max-w-3xl mx-auto px-2 relative z-10">
            Transformăm fiecare vehicul cu pasiune și profesionalism. Folosim tehnici avansate și produse premium pentru rezultate care depășesc așteptările.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto relative z-10">
          {/* Video Section - Left Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#333333]/50">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-[250px] sm:h-[350px] lg:h-[500px] object-cover pointer-events-none"
                style={{ pointerEvents: 'none' }}
              >
                <source src="videos/why.mp4" type="video/mp4" />
                {/* Fallback image if video doesn't load */}
                <div className="w-full h-[250px] sm:h-[350px] lg:h-[500px] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 sm:w-10 sm:h-10 text-black" />
                    </div>
                    <p className="text-white text-base sm:text-lg">Detailing Auto Profesional</p>
                  </div>
                </div>
              </video>
              
              {/* Overlay gradient for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              
              {/* Decorative elements */}
              <div className="absolute -top-2 -left-2 sm:-top-4 sm:-left-4 w-6 h-6 sm:w-8 sm:h-8 bg-[#FFD329] rounded-full opacity-80"></div>
              <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 w-8 h-8 sm:w-12 sm:h-12 bg-[#FFD329]/60 rounded-full opacity-60"></div>
            </div>
          </div>

          {/* Features Section - Right Side */}
          <div className="space-y-4 sm:space-y-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-[#333333]/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-[#333333] hover:border-[#FFD329]/50 hover:shadow-lg hover:shadow-[#FFD329]/10 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FFD329] hover:bg-[#FFD329]/90 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-[#FFD329]/25 transition-all duration-300">
                    <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-[#FFD329] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[#C0C0C0] group-hover:text-white leading-relaxed text-sm sm:text-base transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD329]/30 to-transparent"></div>
    </section>
  );
};

export default WhyZett;