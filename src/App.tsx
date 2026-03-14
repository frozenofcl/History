import Header from './components/Header';
import { useState, useEffect, useRef } from 'react';
import { 
  GraduationCap, Code, 
  Target, User, BookOpen, 
  Building, Award, FolderGit2,
  ArrowLeft, Sun, Moon
} from 'lucide-react';

import Preloader from './Preloader'; 

const TimelineItem = ({ year, title, subtitle, description, icon: Icon }: any) => (
  <div className="relative pl-14 sm:pl-44 py-6 group">
    
    {/* Year (Desktop) */}
    <div className="hidden sm:block absolute left-0 top-[26px] w-28 text-right pr-4">
      <span className="text-sm font-bold text-black dark:text-white">{year}</span>
    </div>

    {/* Timeline Dot */}
    <div className="absolute left-8 sm:left-32 top-[28px] -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white dark:bg-[#0a0a0a] border-2 border-black/30 dark:border-white/30 z-10 transition-all duration-300 group-hover:border-white dark:group-hover:border-white group-hover:bg-white dark:group-hover:bg-white group-hover:shadow-[0_0_12px_rgba(255,255,255,0.8)] dark:group-hover:shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
    
    {/* Content Box */}
    <div className="bg-white/60 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-xl p-5 transition-all hover:border-black/20 dark:hover:border-white/20 h-full">
      <div className="flex items-center gap-2 mb-3 pb-1.5 border-b border-black/5 dark:border-white/10">
        <Icon className="w-4 h-4 text-black dark:text-white shrink-0" />
        <h2 className="text-base font-semibold text-black dark:text-white">{title}</h2>
        <span className="sm:hidden ml-auto text-xs font-bold text-black dark:text-white">{year}</span>
      </div>
      {subtitle && <h4 className="text-[13px] font-medium text-gray-700 dark:text-gray-300 mb-2">{subtitle}</h4>}
      <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
    </div>
  </div>
);

export default function App() {
  const [fillHeight, setFillHeight] = useState(0);
  const [isDark, setIsDark] = useState(true); 
  const [showPreloader, setShowPreloader] = useState(true); 
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));

    const handleScroll = () => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const scrollLine = windowHeight / 1.5; 
      const distance = scrollLine - rect.top;
      
      if (distance < 0) {
        setFillHeight(0);
      } else if (distance > rect.height) {
        setFillHeight(rect.height);
      } else {
        setFillHeight(distance);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling while the preloader is active
  useEffect(() => {
    if (showPreloader) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showPreloader]);

  const toggleTheme = () => {
    // 1. Trigger the preloader to show up again
    setShowPreloader(true);

    // 2. Switch the theme logic
    const newTheme = !isDark ? 'dark' : 'light';
    setIsDark(!isDark);
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    localStorage.setItem('theme', newTheme);
  };

  const timelineData = [
    { year: "2007", title: "Born", description: "Started my life journey in Gobichettipalayam, Erode, Tamil Nadu.", icon: User },
    { year: "2012 - 2018", title: "Primary School", subtitle: "LKG to 5th Standard", description: "Began my academic journey and built strong learning fundamentals at Amala Matriculation Hr. Sec. School.", icon: BookOpen },
    { year: "2018 - 2022", title: "Middle School", subtitle: "6th to 10th Standard", description: "Studied at Shree Gurukulam Higher Secondary School and strengthened my core academic skills.", icon: GraduationCap },
    { year: "2022", title: "First Coding Experience", description: "Started learning programming and explored languages like C++ and Python. This sparked my passion for software.", icon: Code },
    { year: "2022 - 2024", title: "Higher Secondary Education", subtitle: "11th and 12th Standard", description: "Completed higher secondary education at Shree Gurukulam Higher Secondary School.", icon: GraduationCap },
    { year: "2024", title: "College Enrollment", description: "Joined Bharathidasan College of Arts and Science, Erode to pursue a Bachelor's degree in Computer Technology.", icon: Building },
    { year: "2025", title: "Global Recognition & Certifications", subtitle: "Microsoft & Salesforce", description: "Selected as a Microsoft Office Tour Participant, completed 14 Microsoft Certifications via MS Learn, and recognized by Salesforce as an Agentblazer Innovator.", icon: Award },
    { year: "2025", title: "Building & Open Source", subtitle: "8 Projects Completed", description: "Developed and launched multiple projects including AiPedia, ByteSense, GradeCalculator, and my personal Portfolio.", icon: FolderGit2 },
    { year: "2026 - Present", title: "Current Journey", subtitle: "2nd Year Computer Technology Student", description: "Actively building projects, exploring Web Development & Software Engineering, and learning modern technologies every day.", icon: Target }
  ];

  const stats = [
    { label: "Years of Coding", value: "2+" },
    { label: "Projects Built", value: "8" },
    { label: "Microsoft Certs", value: "14" },
    { label: "Languages", value: "6+" }
  ];

  const knowledgeAndInterests = [
    "Web Development", "Software Engineering", "C++", "Java", "Python", 
    "Data Structures", "Git & GitHub", "Problem Solving", "AI Solutions"
  ];

  return (
    <div className="min-h-screen bg-[#f9fafb] dark:bg-[#000] relative font-sans text-sm selection:bg-black/10 dark:selection:bg-white/10 text-black dark:text-white transition-colors duration-300">
      
      {/* ── Global Style to Hide Scrollbar ── */}
      <style>{`
        body {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        body::-webkit-scrollbar {
          display: none; /* Chrome, Safari and Opera */
        }
      `}</style>

      {/* ── Render the Preloader ── */}
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      {/* ── Subtle Background Effect ── */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_20%_30%,rgba(0,0,0,0.04)_0,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.03)_0,transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.02)_0,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.015)_0,transparent_50%)] blur-[60px]" />

      {/* ── Top Navigation Controls ── */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-3">
        
        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          className="flex items-center justify-center w-10 h-10 bg-white/60 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-full hover:border-black/20 dark:hover:border-white/20 transition-all text-black dark:text-white"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
        </button>

        {/* Back to Portfolio Button */}
        <a 
          href="https://frozenn.in/"
          className="flex items-center gap-2 bg-white/60 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-full px-4 h-10 text-sm font-medium hover:border-black/20 dark:hover:border-white/20 transition-all text-black dark:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Portfolio</span>
          <span className="sm:hidden">Portfolio</span>
        </a>
      </div>

      <main className="max-w-4xl mx-auto px-4 pt-24 pb-12 flex flex-col gap-4">
        
        {/* Hero Section */}
        <section className="py-4">
          <h1 className="text-3xl font-bold text-black dark:text-white mb-3 tracking-tight">My History & Background</h1>
          <p className="text-[13px] text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
            A complete journey through my passion for coding, education, and growth as a developer.
          </p>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white/60 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-xl p-5 flex flex-col items-center justify-center hover:border-black/20 dark:hover:border-white/20 transition-all h-full">
              <div className="text-xl font-bold text-black dark:text-white mb-1">{stat.value}</div>
              <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline Section */}
        <div className="py-8">
          <h2 className="text-xl font-bold mb-6 pl-4 flex items-center gap-2">
            <Target className="w-5 h-5" /> The Journey
          </h2>
          
          {/* Global Timeline Container */}
          <div className="relative" ref={timelineRef}>
            
            {/* Base Background Line */}
            <div className="absolute left-8 sm:left-32 top-6 bottom-6 -translate-x-1/2 w-[2px] bg-black/10 dark:bg-white/10 rounded-full" />
            
            {/* Animated Glow Scroll Line */}
            <div 
              className="absolute left-8 sm:left-32 top-6 -translate-x-1/2 w-[2px] bg-black shadow-[0_0_12px_2px_rgba(0,0,0,0.5)] dark:bg-white dark:shadow-[0_0_12px_2px_rgba(255,255,255,0.8)] rounded-full transition-all duration-100 ease-out z-0"
              style={{ height: `${fillHeight}px`, maxHeight: 'calc(100% - 48px)' }} 
            />

            {/* Timeline Items Wrapper */}
            <div className="space-y-0">
              {timelineData.map((item, index) => (
                <TimelineItem key={index} {...item} />
              ))}
            </div>
          </div>
        </div>

        {/* Two Column Grid: Education & Goals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          
          {/* Education Details */}
          <section className="bg-white/60 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-xl p-5 hover:border-black/20 dark:hover:border-white/20 transition-all flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-black/5 dark:border-white/10 shrink-0">
              <h2 className="text-base font-semibold text-black dark:text-white">Education Details</h2>
            </div>
            <ul className="space-y-4 flex-1">
              <li className="text-[13px] text-gray-600 dark:text-gray-400">
                <span className="font-semibold text-black dark:text-white block mb-0.5">Bharathidasan College of Arts and Science</span>
                Bachelor's in Computer Technology (2nd Year)
              </li>
              <li className="text-[13px] text-gray-600 dark:text-gray-400 pt-3 border-t border-black/5 dark:border-white/10">
                <span className="font-semibold text-black dark:text-white block mb-0.5">Shree Gurukulam Higher Secondary School</span>
                12th Standard
              </li>
              <li className="text-[13px] text-gray-600 dark:text-gray-400 pt-3 border-t border-black/5 dark:border-white/10">
                <span className="font-semibold text-black dark:text-white block mb-0.5">Amala Matriculation Hr. Sec. School</span>
                Primary Education
              </li>
            </ul>
          </section>

          {/* Goals Block */}
          <section className="bg-white/60 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-xl p-5 hover:border-black/20 dark:hover:border-white/20 transition-all flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-black/5 dark:border-white/10 shrink-0">
              <h2 className="text-base font-semibold text-black dark:text-white">My Goals</h2>
            </div>
            <ul className="space-y-3 flex-1 flex flex-col justify-center">
              {[
                "Join Zoho Corporation as a software developer",
                "Master Java programming and object-oriented design",
                "Build a strong foundation in Java & C++ for competitive programming",
                "Build meaningful real-world applications",
                "Become a versatile IT professional"
              ].map((goal, idx) => (
                <li key={idx} className="text-[13px] text-gray-600 dark:text-gray-400 flex gap-2.5 items-start">
                  <span className="text-gray-400 dark:text-gray-500 mt-0.5 leading-none">•</span>
                  <span className="leading-snug">{goal}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Skills Section */}
        <section className="bg-white/60 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-xl p-5 mt-4 hover:border-black/20 dark:hover:border-white/20 transition-all">
          <div className="flex items-center gap-2 mb-3 pb-1.5 border-b border-black/5 dark:border-white/10">
            <h2 className="text-base font-semibold text-black dark:text-white">Skills & Interests</h2>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {knowledgeAndInterests.map((item, idx) => (
              <span key={idx} className="bg-white/40 dark:bg-white/5 backdrop-blur-md border border-black/5 dark:border-white/10 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-[12px] font-medium shadow-sm cursor-default">
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 text-center text-[11px] text-gray-500 dark:text-gray-400 border-t border-black/5 dark:border-white/10 pt-6 pb-2" style={{ animationDelay: '600ms' }}>
          <p>
            Built by Sabareesh. Find me on <a href="https://discord.com/users/1272910357517701147" className="text-gray-700 dark:text-gray-300 font-semibold hover:underline">Discord</a> and <a href="https://github.com/Frozen-47" className="text-gray-700 dark:text-gray-300 font-semibold hover:underline">GitHub</a>
          </p>
        </footer>

      </main>
    </div>
  );
}