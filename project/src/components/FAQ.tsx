import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Ce servicii oferă 4DETAILING?',
      answer: 'Oferim detailing interior/exterior complet, polish exterior în 2 pași, polish faruri, retapițare plafon, spălătorie interior/exterior, ceramică pe piele și caroserie, revopsit scaun șofer și polish trimuri interioare.'
    },
    {
      question: 'Unde vă aflați și cum pot programa?',
      answer: 'Ne găsești pe Str. Someș Nr. 2C, București. Pentru programare, sună la 0757063376 sau trimite DM. Suntem ușor accesibili din toată capitala.'
    },
    {
      question: 'Ce înseamnă "de la zgârieturi la WOW"?',
      answer: 'Transformăm imperfecțiunile în perfecțiune! Prin polish-ul nostru în 2 pași și aplicarea ceramicii, eliminăm zgârieturile și imperfecțiunile, oferind un luciu impecabil care te va uimi.'
    },
    {
      question: 'Cât costă serviciile și cât durează?',
      answer: 'Pachetele noastre încep de la 150 RON (Bronze - 2-3 ore), 250 RON (Silver - 4-5 ore) și 400 RON (Gold - 6-8 ore). Toate includ rezultat garantat și atenție maximă la detalii.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#0F0F0F] via-[#1A1A1A] to-[#0A0A0A] relative overflow-hidden border-t border-[#333333]/50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* FAQ themed floating elements */}
        <div className="absolute top-16 right-16 w-20 h-20 bg-[#FFD329]/8 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-28 h-28 bg-[#C0C0C0]/6 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-[#FFD329]/6 rounded-full blur-xl animate-pulse delay-700"></div>
        
        {/* Subtle question mark pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFD329' fill-opacity='0.1'%3E%3Ctext x='20' y='40' font-family='Arial' font-size='30' font-weight='bold'%3E?%3C/text%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 relative z-10">
              Întrebări <span className="text-[#FFD329]">frecvente</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-[#C0C0C0] px-2 relative z-10">
              Găsește răspunsurile la cele mai comune întrebări legate de serviciile și procesul nostru de detailing.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 relative z-10">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-black/70 backdrop-blur-sm border border-[#1C1C1C] rounded-2xl overflow-hidden hover:border-[#FFD329]/50 hover:shadow-lg hover:shadow-[#FFD329]/10 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 text-left flex items-center justify-between hover:bg-[#1C1C1C]/30 transition-colors"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-white pr-3 sm:pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#FFD329] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-[#C0C0C0] flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-5 lg:pb-6">
                    <div className="border-t border-[#1C1C1C] pt-4 sm:pt-5 lg:pt-6">
                      <p className="text-[#C0C0C0] leading-relaxed text-sm sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <p className="text-[#C0C0C0] mb-4 text-sm sm:text-base">Mai ai si alte intrebari?</p>
            <button className="bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-6 py-3 rounded-lg font-bold transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD329]/25 hover:scale-105">
              Contactează-ne
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;