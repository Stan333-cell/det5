import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const transformations = [
    {
      before: 'images/before.jpg',
      after: 'images/after.jpg',
      title: 'Detailing Interior Complet',
      description: 'Ceramică pe piele, polish trimuri interioare și retapițare plafon pentru aspect premium.'
    },
    {
      before: '',
      after: '',
      title: 'Polish Exterior în 2 Pași' ,
      description: 'Transformare completă cu polish profesional și ceramică pe caroserie pentru luciu impecabil.' 
    },
    {
      before: '',
      after: '',
      title: 'Revopsit Scaun Șofer',
      description: 'Restaurare completă scaun șofer cu materiale premium pentru confort și aspect nou.'
    }
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPositionTouch(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      updateSliderPositionTouch(e);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % transformations.length);
    setSliderPosition(50); // Reset slider position
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + transformations.length) % transformations.length);
    setSliderPosition(50); // Reset slider position
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  const currentTransformation = transformations[currentSlide];

  return (
    <section id="gallery" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#1A1A1A] via-[#0F0F0F] to-[#1A1A1A] relative overflow-hidden border-t border-[#333333]/50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Car wash bubbles effect */}
        <div className="absolute top-1/4 left-1/3 w-16 h-16 bg-[#FFD329]/10 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-[#C0C0C0]/8 rounded-full blur-2xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-[#FFD329]/8 rounded-full blur-lg animate-bounce delay-300"></div>
        <div className="absolute bottom-1/4 left-1/4 w-20 h-20 bg-[#C0C0C0]/6 rounded-full blur-xl animate-pulse delay-1500"></div>
        
        {/* Subtle diagonal lines */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255, 211, 41, 0.1) 35px, rgba(255, 211, 41, 0.1) 36px)`,
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 relative z-10">
            Proiectele <span className="text-[#FFD329]">Noastre</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#C0C0C0] max-w-3xl mx-auto mb-3 sm:mb-4 px-2 relative z-10">
            Descoperă transformările uimitoare - de la zgârieturi la WOW! Fiecare proiect demonstrează cum transformăm imperfecțiunile în perfecțiune.
          </p>
          <p className="text-[#FFD329] font-semibold text-sm sm:text-base">
            Trage cursorul pentru a descoperi transformarea uimitoare
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Before/After Slider */}
          <div 
            ref={containerRef}
            className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Before Image */}
            <div className="absolute inset-0">
              <img 
                src={currentTransformation.before} 
                alt="Before"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-gray-800 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                Inainte
              </div>
            </div>

            {/* After Image */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img 
                src={currentTransformation.after} 
                alt="After"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-[#FFD329] text-black px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                Dupa
              </div>
            </div>

            {/* Slider Line */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-[#FFD329] z-10 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Slider Handle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 bg-[#FFD329] rounded-full border-2 sm:border-4 border-white shadow-lg flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button 
              onClick={prevSlide}
              className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 bg-black/70 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-20"
            >
              <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 bg-black/70 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-20"
            >
              <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Transformation Info */}
          <div className="text-center mt-6 sm:mt-8">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2">
              {currentTransformation.title}
            </h3>
            <p className="text-[#C0C0C0] mb-4 sm:mb-6 text-sm sm:text-base px-2">
              {currentTransformation.description}
            </p>

            {/* Slide Indicators */}
            <div className="flex justify-center space-x-2 mb-4">
              {transformations.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSlide(index);
                    setSliderPosition(50);
                  }}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-[#FFD329]' : 'bg-[#666666] hover:bg-[#888888]'
                  }`}
                />
              ))}
            </div>

            <p className="text-[#C0C0C0] text-xs sm:text-sm">
              {currentSlide + 1} of {transformations.length}
            </p>

            <div className="mt-6 sm:mt-8">
              <button className="bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD329]/25 hover:scale-105">
                Vezi Galerie
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom border separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD329]/30 to-transparent"></div>
    </section>
  );
};

export default Gallery;