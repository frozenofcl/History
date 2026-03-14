import React from 'react';
import { 
  MapPin, GraduationCap, Code, 
  Target, Trophy, Sparkles, 
  User, BookOpen, Building, Award, FolderGit2
} from 'lucide-react';

const TimelineItem = ({ year, title, subtitle, description, category, icon: Icon }: any) => (
  <div className="relative pl-8 sm:pl-32 py-4 group">
    {/* Timeline line */}
    <div className="absolute left-4 sm:left-[7.5rem] top-0 bottom-0 w-px bg-black/10 dark:bg-white/10 group-last:bottom-auto group-last:h-full transition-colors" />
    
    {/* Year (Desktop) */}
    <div className="hidden sm:block absolute left-0 top-9 w-24 text-right">
      <span className="text-sm font-bold text-black dark:text-white">{year}</span>
    </div>

    {/* Timeline Dot */}
    <div className="absolute left-[0.65rem] sm:left-[7.15rem] top-[2.4rem] w-3 h-3 rounded-full bg-white dark:bg-black border-2 border-black/30 dark:border-white/30 z-10 transition-all duration-300 group-hover:border-black dark:group-hover:border-white group-hover:bg-black dark:group-hover:bg-white group-hover:scale-125" />
    
    {/* Content Box - Using your EXACT glass theme */}
    <div className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] rounded-xl p-5 transition-all hover:border-black/20 dark:hover:border-white/20 hover:shadow-lg">
      <div className="flex items-center gap-2 mb-3 pb-1.5 border-b border-black/5 dark:border-white/10">
        <Icon className="w-4 h-4 text-black dark:text-white" />
        <h2 className="text-base font-semibold text-black dark:text-white">{title}</h2>
        <span className="sm:hidden ml-auto text-xs font-bold text-black dark:text-white">{year}</span>
      </div>
      {subtitle && <h4 className="text-[13px] font-medium text-gray-700 dark:text-gray-300 mb-2">{subtitle}</h4>}
      <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
    </div>
  </div>
);

export default function App() {
  const timelineData = [
    { year: "2007", title: "Born", description: "Started my life journey in Gobichettipalayam, Erode, Tamil Nadu.", category: "Personal", icon: User },
    { year: "2012 - 2018", title: "Primary School", subtitle: "LKG to 5th Standard", description: "Began my academic journey and built strong learning fundamentals at Amala Matriculation Hr. Sec. School.", category: "Education", icon: BookOpen },
    { year: "2018 - 2022", title: "Middle School", subtitle: "6th to 10th Standard", description: "Studied at Shree Gurukulam Higher Secondary School and strengthened my core academic skills.", category: "Education", icon: GraduationCap },
    { year: "2022", title: "First Coding Experience", description: "Started learning programming and explored languages like C++ and Python. This sparked my passion for software.", category: "Tech Journey", icon: Code },
    { year: "2022 - 2024", title: "Higher Secondary Education", subtitle: "11th and 12th Standard", description: "Completed higher secondary education at Shree Gurukulam Higher Secondary School.", category: "Education", icon: GraduationCap },
    { year: "2024", title: "College Enrollment", description: "Joined Bharathidasan College of Arts and Science, Erode to pursue a Bachelor's degree in Computer Technology.", category: "Education", icon: Building },
    { year: "2025", title: "Global Recognition & Certifications", subtitle: "Microsoft & Salesforce", description: "Selected as a Microsoft Office Tour Participant, completed 14 Microsoft Certifications via MS Learn, and recognized by Salesforce as an Agentblazer Innovator.", category: "Achievements", icon: Award },
    { year: "2025", title: "Building & Open Source", subtitle: "8 Projects Completed", description: "Developed and launched multiple projects including AiPedia, ByteSense, GradeCalculator, and my personal Portfolio.", category: "Projects", icon: FolderGit2 },
    { year: "2025 - Present", title: "Current Journey", subtitle: "2nd Year Computer Technology Student", description: "Actively building projects, exploring Web Development & Software Engineering, and learning modern technologies every day.", category: "Present", icon: Target }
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
    <div className="min-h-screen relative font-sans text-sm selection:bg-black/10 dark:selection:bg-white/10 text-black dark:text-white">
      
      {/* ── Subtle, Clean Monochrome Background (From your App.tsx) ── */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_20%_30%,rgba(0,0,0,0.04)_0,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.03)_0,transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.04)_0,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.03)_0,transparent_50%)] blur-[60px]" />

      {/* ── Main Container matching your layout ── */}
      <main className="max-w-4xl mx-auto px-4 pt-24 pb-12 flex flex-col gap-4">
        
        {/* Hero Section */}
        <section className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] rounded-xl p-8 text-center hover:border-black/20 dark:hover:border-white/20 transition-all">
          <h1 className="text-3xl font-bold text-black dark:text-white mb-3 tracking-tight">My History & Background</h1>
          <p className="text-[13px] text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            A complete journey through my passion for coding, education, and growth as a developer.
          </p>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] rounded-xl p-5 text-center hover:border-black/20 dark:hover:border-white/20 transition-all">
              <div className="text-xl font-bold text-black dark:text-white mb-1">{stat.value}</div>
              <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline Section */}
        <div className="py-8">
          <h2 className="text-xl font-bold mb-6 pl-4 flex items-center gap-2">
            <Target className="w-5 h-5" /> The Journey
          </h2>
          <div className="space-y-0">
            {timelineData.map((item, index) => (
              <TimelineItem key={index} {...item} />
            ))}
          </div>
        </div>

        {/* Two Column Grid: Education & Goals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Education Details */}
          <section className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] rounded-xl p-5 hover:border-black/20 dark:hover:border-white/20 transition-all flex-1">
            <div className="flex items-center gap-2 mb-3 pb-1.5 border-b border-black/5 dark:border-white/10">
              <h2 className="text-base font-semibold text-black dark:text-white">Education Details</h2>
            </div>
            <ul className="space-y-3">
              <li className="text-[13px] text-gray-600 dark:text-gray-300">
                <span className="font-semibold text-black dark:text-white block">Bharathidasan College of Arts and Science</span>
                Bachelor's in Computer Technology (2nd Year)
              </li>
              <li className="text-[13px] text-gray-600 dark:text-gray-300 pt-2 border-t border-black/5 dark:border-white/10">
                <span className="font-semibold text-black dark:text-white block">Shree Gurukulam Higher Secondary School</span>
                12th Standard
              </li>
              <li className="text-[13px] text-gray-600 dark:text-gray-300 pt-2 border-t border-black/5 dark:border-white/10">
                <span className="font-semibold text-black dark:text-white block">Amala Matriculation Hr. Sec. School</span>
                Primary Education
              </li>
            </ul>
          </section>

          {/* Goals Block (Matching your paste) */}
          <section className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] rounded-xl p-5 hover:border-black/20 dark:hover:border-white/20 transition-all flex-1">
            <div className="flex items-center gap-2 mb-3 pb-1.5 border-b border-black/5 dark:border-white/10">
              <h2 className="text-base font-semibold text-black dark:text-white">My Goals</h2>
            </div>
            <ul className="space-y-2.5">
              {[
                "Join Zoho Corporation as a software developer",
                "Master Java programming and object-oriented design",
                "Build a strong foundation in Java & C++ for competitive programming",
                "Build meaningful real-world applications",
                "Become a versatile IT professional"
              ].map((goal, idx) => (
                <li key={idx} className="text-[13px] text-gray-600 dark:text-gray-300 flex gap-2">
                  <span className="text-gray-400 dark:text-gray-500">•</span>
                  {goal}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Skills Section */}
        <section className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] rounded-xl p-5 mt-4 hover:border-black/20 dark:hover:border-white/20 transition-all">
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
        <footer className="mt-8 text-center text-[11px] text-gray-500 dark:text-gray-400 border-t border-black/5 dark:border-white/10 pt-6 pb-2">
          <p>Built by Sabareesh. Expanding the journey.</p>
        </footer>

      </main>
    </div>
  );
}