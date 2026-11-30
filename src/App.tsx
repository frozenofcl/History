import { useState, useEffect, useRef } from 'react';
import { 
  GraduationCap, Code, 
  Target, User, BookOpen, 
  Building, Award, FolderGit2
} from 'lucide-react';

import Preloader from './Preloader'; 
import Header from './components/Header';

const TimelineItem = ({ year, title, subtitle, description, icon: Icon }: any) => (
  <div className="relative pl-14 sm:pl-44 py-6 group">
    <div className="hidden sm:block absolute left-0 top-[26px] w-28 text-right pr-4">
      <span className="text-sm font-bold text-gray-900 dark:text-white">{year}</span>
    </div>

    <div className="absolute left-8 sm:left-32 top-[28px] -translate-x-1/2 w-3 h-3 rounded-full bg-white dark:bg-black border-2 border-gray-300 dark:border-neutral-700 z-10 transition-all duration-300 group-hover:border-black dark:group-hover:border-white group-hover:bg-black dark:group-hover:bg-white group-hover:shadow-[0_0_10px_rgba(0,0,0,0.5)] dark:group-hover:shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
    
    <div className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl p-5 transition-colors hover:border-gray-300 dark:hover:border-neutral-700 h-full">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-200 dark:border-neutral-800/60">
        <Icon className="w-4 h-4 text-gray-900 dark:text-white shrink-0" />
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">{title}</h2>
        <span className="sm:hidden ml-auto text-xs font-bold text-gray-900 dark:text-white">{year}</span>
      </div>
      {subtitle && <h4 className="text-[13px] font-medium text-gray-700 dark:text-neutral-300 mb-2">{subtitle}</h4>}
      <p className="text-[13px] text-gray-600 dark:text-neutral-400 leading-relaxed">{description}</p>
    </div>
  </div>
);

export default function App() {
  const [fillHeight, setFillHeight] = useState(0);
  const [showPreloader, setShowPreloader] = useState(true); 
  const timelineRef = useRef<HTMLDivElement>(null);

  const animClass = ""; 

  useEffect(() => {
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

  useEffect(() => {
    if (showPreloader) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showPreloader]);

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

  return (
    <div className="min-h-screen bg-white dark:bg-black relative font-sans text-sm selection:bg-black/10 dark:selection:bg-white/20 text-gray-900 dark:text-white transition-colors duration-300">
      
      <style>{`
        body {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        body::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      <Header onThemeSwitch={() => setShowPreloader(true)} />

      <main className="max-w-4xl mx-auto px-4 pt-24 pb-12 flex flex-col gap-4">
        
        <section className="py-4 mt-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">My History & Background</h1>
          <p className="text-[14px] text-gray-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
            A complete journey through my passion for coding, education, and growth as a developer.
          </p>
        </section>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl p-5 flex flex-col items-center justify-center hover:border-gray-300 dark:hover:border-neutral-700 transition-colors h-full">
              <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-[11px] font-medium text-gray-500 dark:text-neutral-500 uppercase tracking-wider text-center">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="py-8">
          <h2 className="text-xl font-bold mb-6 pl-4 flex items-center gap-2 text-gray-900 dark:text-white">
            <Target className="w-5 h-5" /> The Journey
          </h2>
          
          <div className="relative" ref={timelineRef}>
            <div className="absolute left-8 sm:left-32 top-6 bottom-6 -translate-x-1/2 w-[2px] bg-gray-200 dark:bg-neutral-800 rounded-full" />
            
            <div 
              className="absolute left-8 sm:left-32 top-6 -translate-x-1/2 w-[2px] bg-gradient-to-b from-gray-900 via-gray-900 dark:from-white dark:via-white to-transparent z-0 shadow-[0_0_15px_1px_rgba(0,0,0,0.3)] dark:shadow-[0_0_15px_1px_rgba(255,255,255,0.4)]"
              style={{ 
                height: `${fillHeight}px`, 
                maxHeight: 'calc(100% - 48px)'
              }} 
            />
            
            <div className="space-y-0">
              {timelineData.map((item, index) => (
                <TimelineItem key={index} {...item} />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 items-stretch">
          <section className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl p-5 hover:border-gray-300 dark:hover:border-neutral-700 transition-colors flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200 dark:border-neutral-800 shrink-0">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Education Details</h2>
            </div>
            <ul className="space-y-4 flex-1 mt-1">
              <li className="text-[13px] text-gray-600 dark:text-neutral-400">
                <span className="font-semibold text-gray-900 dark:text-white block mb-0.5">Bharathidasan College of Arts and Science</span>
                Bachelor's in Computer Technology (2nd Year)
              </li>
              <li className="text-[13px] text-gray-600 dark:text-neutral-400">
                <span className="font-semibold text-gray-900 dark:text-white block mb-0.5">Shree Gurukulam Higher Secondary School</span>
                12th Standard
              </li>
              <li className="text-[13px] text-gray-600 dark:text-neutral-400">
                <span className="font-semibold text-gray-900 dark:text-white block mb-0.5">Amala Matriculation Hr. Sec. School</span>
                Primary Education
              </li>
            </ul>
          </section>

          <section className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl p-5 hover:border-gray-300 dark:hover:border-neutral-700 transition-colors flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200 dark:border-neutral-800 shrink-0">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">My Goals</h2>
            </div>
            <ul className="space-y-3 flex-1 mt-1 flex flex-col justify-center">
              {[
                "Join Zoho Corporation as a software developer",
                "Master Java programming and object-oriented design",
                "Build a strong foundation in Java & C++ for competitive programming",
                "Build meaningful real-world applications",
                "Become a versatile IT professional"
              ].map((goal, idx) => (
                <li key={idx} className="text-[13px] text-gray-600 dark:text-neutral-400 flex gap-2.5 items-start">
                  <span className="text-gray-400 dark:text-neutral-600 mt-0.5 leading-none">•</span>
                  <span className="leading-snug">{goal}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <footer className={`mt-8 text-center text-[11px] text-secondary border-t border-black/10 dark:border-white/10 pt-6 pb-2 ${animClass}`} style={{ animationDelay: '600ms' }}>
            <p>
                Built by Sabareesh. Find me on <a href="https://discord.com/users/1272910357517701147" className="text-muted font-semibold hover:underline">Discord</a> and <a href="https://github.com/frozenofcl" className="text-muted font-semibold hover:underline">GitHub</a>
            </p>
        </footer>

      </main>
    </div>
  );
}