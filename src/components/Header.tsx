import React, { useState, useEffect } from 'react';
import { Moon, Sun, ArrowLeft } from 'lucide-react'; 

// Defined directly in the file instead of importing
const STATUS_MESSAGES = [
  "Documenting my journey",
  "Continuous learner",
  "Building for the future",
  "Exploring new technologies"
];

interface HeaderProps {
  onThemeSwitch: () => void;
}

const Header: React.FC<HeaderProps> = ({ onThemeSwitch }) => {
  const [scrolled, setScrolled] = useState(false);
  
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true; 
  });
  
  const [statusIndex, setStatusIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // SMOOTHER TRANSITION LOGIC
  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true); // Start exit animation
      setTimeout(() => {
        setStatusIndex((prev) => (prev + 1) % STATUS_MESSAGES.length); 
        setIsFading(false); // Start enter animation
      }, 500); // Wait for exit to finish
    }, 4000); 

    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    
    onThemeSwitch();
  };

  return (
    // Replaced standard background with Liquid Glass styling on scroll
    <header className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300 mx-auto max-w-4xl w-[calc(100%-2rem)] md:w-full rounded-full border ${scrolled ? 'bg-gradient-to-b from-white/40 to-white/10 dark:from-white/10 dark:to-transparent backdrop-blur-2xl border-white/40 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.1),inset_0_1px_1px_rgba(255,255,255,0.6)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.1)]' : 'bg-transparent border-transparent shadow-none'}`}>
      <div className="px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://avatars.githubusercontent.com/u/174297688?s=400&u=508e39659f0b8caea9123ef919370168414f7e28&v=4" 
            alt="Sabareesh Avatar" 
            className="w-10 h-10 rounded-full border-2 border-border transition-transform"
          />
          <div className="flex flex-col">
            <span className="text-primary font-semibold text-sm leading-tight">Sabareesh</span>
            <div className="flex items-center gap-1.5 text-[10px] text-secondary overflow-hidden h-4">
              
              {/* UPDATED: Smooth Blur + Scale Transition */}
              <span 
                className={`transition-all duration-700 ease-in-out transform ${
                  isFading 
                    ? 'opacity-0 blur-md scale-95 translate-y-2'  // Exit state: Blurry, smaller, slightly down
                    : 'opacity-100 blur-0 scale-100 translate-y-0' // Enter state: Sharp, normal size, centered
                }`}
              >
                {STATUS_MESSAGES[statusIndex]}
              </span>
              
              <div className="flex items-center gap-0.5" aria-hidden="true">
                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-[pulse_1.5s_ease-in-out_infinite]"></div>
                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-[pulse_1.5s_ease-in-out_infinite_0.2s]"></div>
                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-[pulse_1.5s_ease-in-out_infinite_0.4s]"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full text-secondary hover:text-primary hover:bg-surface transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* ── Back to Portfolio Button ── */}
          <a 
            href="https://frozenn.in/"
            className="flex items-center gap-1.5 rounded-full text-xs px-4 py-1.5 relative overflow-hidden group border border-gray-200 !bg-white !text-black hover:!text-black hover:!bg-gray-50 dark:!bg-black dark:!text-white dark:border-gray-800 dark:hover:!bg-gray-900 dark:hover:!text-white transition-all shadow-md outline-none focus:outline-none"
          >
            <ArrowLeft size={14} className="relative z-10" />
            <span className="relative z-10 hidden sm:inline">Back to Portfolio</span>
            <span className="relative z-10 sm:hidden">Portfolio</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;