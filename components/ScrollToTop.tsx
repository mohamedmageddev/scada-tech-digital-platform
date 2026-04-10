import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled upto 300px
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Set the top cordinate to 0
  // make scrolling smooth
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50">
      <button
        type="button"
        onClick={scrollToTop}
        className={`
          group relative flex items-center justify-center
          p-3 md:p-4 rounded-full shadow-xl 
          bg-blue-600 text-white 
          border-2 border-white/20 backdrop-blur-sm
          transition-all duration-500 ease-out transform
          hover:bg-blue-700 hover:scale-110 hover:shadow-blue-500/50 hover:-translate-y-1
          focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
        `}
        aria-label="Scroll to top"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300 animate-pulse"></div>
        
        {/* Icon */}
        <ArrowUp className="h-5 w-5 md:h-6 md:w-6 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={2.5} />
      </button>
    </div>
  );
};

export default ScrollToTop;