import React, { useState, useEffect } from 'react';
import { Moon, Sun, ArrowLeft } from 'lucide-react'; 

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
  
  // Sync theme from URL parameters first
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlTheme = params.get('theme');
      
      if (urlTheme === 'dark' || urlTheme === 'light') {
        const isUrlDark = urlTheme === 'dark';
        document.documentElement.classList.toggle('dark', isUrlDark);
        localStorage.setItem('theme', urlTheme);
        // Clean up the URL
        window.history.replaceState({}, document.title, window.location.pathname);
        return isUrlDark;
      }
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

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true); 
      setTimeout(() => {
        setStatusIndex((prev) => (prev + 1) % STATUS_MESSAGES.length); 
        setIsFading(false); 
      }, 500); 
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
    <header className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300 mx-auto max-w-4xl w-[calc(100%-2rem)] md:w-full rounded-full border ${scrolled ? 'bg-gradient-to-b from-white/40 to-white/10 dark:from-white/10 dark:to-transparent backdrop-blur-2xl border-white/40 dark:border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.6)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.1)]' : 'bg-transparent border-transparent shadow-none'}`}>
      <div className="px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://avatars.githubusercontent.com/u/174297688?s=400&u=508e39659f0b8caea9123ef919370168414f7e28&v=4" 
            alt="Sabareesh Avatar" 
            className="w-10 h-10 rounded-full border-2 border-black/10 dark:border-white/10 transition-transform"
          />
          <div className="flex flex-col">
            <span className="text-black dark:text-white font-semibold text-sm leading-tight">Sabareesh</span>
            <div className="flex items-center gap-1.5 text-[10px] text-gray-500 dark:text-gray-400 overflow-hidden h-4">
              <span 
                className={`transition-all duration-700 ease-in-out transform ${
                  isFading 
                    ? 'opacity-0 blur-md scale-95 translate-y-2'
                    : 'opacity-100 blur-0 scale-100 translate-y-0' 
                }`}
              >
                {STATUS_MESSAGES[statusIndex]}
              </span>
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {/* Changed from bg-sky-500 to bg-purple-700 */}
                <div className="w-1 h-1 rounded-full bg-purple-700 animate-[pulse_1.5s_ease-in-out_infinite]"></div>
                <div className="w-1 h-1 rounded-full bg-purple-700 animate-[pulse_1.5s_ease-in-out_infinite_0.2s]"></div>
                <div className="w-1 h-1 rounded-full bg-purple-700 animate-[pulse_1.5s_ease-in-out_infinite_0.4s]"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Pass the current theme via URL & updated to true neutral colors */}
          <a 
            href={`https://frozenn.in/?theme=${isDark ? 'dark' : 'light'}`}
            className="flex items-center gap-2 rounded-lg text-xs px-4 py-2 font-medium border border-black/10 bg-white text-black hover:bg-black/5 dark:bg-black dark:text-white dark:border-white/20 dark:hover:bg-white/10 transition-all shadow-sm active:scale-95"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Back to Portfolio</span>
            <span className="sm:hidden">Portfolio</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;