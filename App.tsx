import React, { useState, useEffect } from 'react';
import BackgroundCanvas from './components/BackgroundCanvas';
import ElectricCard from './components/ElectricCard';
import ProjectModal from './components/ProjectModal';
import { audioService } from './services/audioService';
import { explainProject } from './services/geminiService';
import { Project, Experience } from './types';

// --- Data ---
const EXPERIENCES: Experience[] = [
  {
    id: 'edu',
    year: '2022.9 - 2026.6',
    title: 'EDUCATION',
    organization: 'Yangtze University',
    description: 'Data Structures, Software Engineering, OS Principles, Database Principles, Computer Networks, Machine Learning, Deep Learning, Computer Vision, Data Visualization.'
  },
  {
    id: 'intern',
    year: '2024.07 - 2024.08',
    title: 'INTERNSHIP',
    organization: 'Shanghai Jishu Tech',
    description: 'Autonomous Driving Data Quality Inspector. Responsible for ADAS data annotation quality inspection and reporting.'
  }
];

const PROJECTS: Project[] = [
  {
    id: 'mask-rcnn',
    title: 'Dynamic Snake Vision Mask R-CNN',
    role: 'Lead Researcher',
    link: 'https://link.springer.com/article/10.1007/s12145-025-02014-5',
    tech: ['Python', 'PyTorch', 'Mask R-CNN', 'Computer Vision'],
    description: 'Led a provincial innovation project to extract microfracture parameters from electrical logging images. Published a 1st-author SCI paper.',
    details: 'Developed "Dynamic Snake Vision Mask R-CNN", a specialized deep learning model for detecting microfractures in geological logging images. The model integrates snake-like convolution to better track curvilinear fracture structures, significantly improving segmentation accuracy over standard R-CNN baselines. Achievements include Accepted Paper in SCI journal, Patents, and Software Copyrights.'
  },
  {
    id: 'yolov8',
    title: 'YOLOv8 Manhole Hazard ID',
    role: 'System Architect',
    link: 'https://github.com/evenstar1203/well-detect',
    tech: ['YOLOv8', 'Siamese Networks', 'PyQt5', 'Remote Sensing'],
    description: 'Developed a system combining YOLOv8 and Siamese Networks for manhole cover hazard identification.',
    details: 'Created a robust hazard identification system for urban infrastructure. Utilized YOLOv8 for object detection and Siamese Networks for few-shot learning to handle rare hazard types. The system includes a desktop GUI and a remote backend for real-time inference. Awarded National Third Prize in China Student Service Outsourcing Competition.'
  }
];

const App: React.FC = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const [modalLoading, setModalLoading] = useState(false);
  const [activeProjectTitle, setActiveProjectTitle] = useState('');

  // Typing Effect
  useEffect(() => {
    const phrases = ["YIHANG LU", "AI RESEARCHER", "COMPUTER VISION", "DEEP LEARNING"];
    const handleTyping = () => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  // Audio Toggle
  const toggleAudio = async () => {
    const playing = await audioService.toggle();
    setAudioEnabled(playing);
  };

  // Handle AI Explain
  const handleExplain = async (project: Project) => {
    setModalOpen(true);
    setActiveProjectTitle(project.title);
    setModalLoading(true);
    setModalContent('');
    
    const result = await explainProject(project.title, project.details);
    setModalContent(result);
    setModalLoading(false);
  };

  // Smooth Scroll Handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen text-white selection:bg-pink-500 selection:text-white">
      <BackgroundCanvas />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div 
            className="font-mono font-bold text-xl tracking-tighter cursor-pointer hover:text-purple-400 transition-colors"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            LU<span className="text-purple-500">_</span>YIHANG
          </div>
          <div className="hidden md:flex items-center gap-6 font-mono text-sm font-bold">
            <button onClick={() => scrollToSection('education')} className="hover:text-purple-400 transition-colors">/EDUCATION</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-purple-400 transition-colors">/PROJECTS</button>
            <button onClick={() => scrollToSection('contact')} className="text-pink-500 hover:text-pink-400 transition-colors">/CONTACT</button>
            <button 
              onClick={toggleAudio}
              className={`px-4 py-2 rounded border transition-all duration-300 ${
                audioEnabled 
                ? 'bg-blue-600 border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.6)]' 
                : 'bg-transparent border-white/20 hover:bg-white/5'
              }`}
            >
              {audioEnabled ? 'SND: ON' : 'SND: OFF'}
            </button>
          </div>
          {/* Mobile Menu Placeholder */}
          <div className="md:hidden">
            <button onClick={toggleAudio} className="text-xs px-2 py-1 border border-white/20 rounded">
              {audioEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20">
          <div className="text-center relative">
            <h1 className="font-mono text-5xl md:text-8xl font-bold mb-6 leading-tight tracking-tight">
              {text}
              <span className="animate-blink text-pink-500">_</span>
            </h1>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 mb-12"></div>
            
            <button 
              onClick={() => scrollToSection('education')}
              className="group relative inline-flex items-center justify-center px-8 py-3 font-mono font-bold text-white transition-all duration-200 bg-transparent border border-white/20 hover:border-purple-500 rounded-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] overflow-hidden cursor-pointer"
            >
              <span className="relative z-10 group-hover:text-white">EXPLORE WORK &darr;</span>
              <div className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
            </button>
          </div>
        </section>

        {/* Marquee */}
        <div className="w-full bg-white/5 border-y border-white/10 py-4 overflow-hidden">
          <div className="whitespace-nowrap animate-marquee font-mono text-2xl text-gray-400/50">
            COMPUTER VISION <span className="text-pink-500 mx-4">//</span> 
            YOLOv8 <span className="text-pink-500 mx-4">//</span> 
            DEEP LEARNING <span className="text-pink-500 mx-4">//</span> 
            MASK R-CNN <span className="text-pink-500 mx-4">//</span> 
            SCIENTIFIC RESEARCH <span className="text-pink-500 mx-4">//</span> 
            PYTHON <span className="text-pink-500 mx-4">//</span>
            COMPUTER VISION <span className="text-pink-500 mx-4">//</span> 
            YOLOv8 <span className="text-pink-500 mx-4">//</span> 
            DEEP LEARNING <span className="text-pink-500 mx-4">//</span> 
          </div>
        </div>

        {/* Education Section */}
        <section id="education" className="container mx-auto px-4 py-32">
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-16 flex items-end">
            <span className="text-purple-500 mr-2 text-6xl">/</span> EDUCATION & EXP
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 h-full">
              <ElectricCard number="01" title="EDUCATION" color="#dd8448" delay="0s">
                <p className="text-xl md:text-2xl font-bold text-white mb-2">
                  {EXPERIENCES[0].organization}
                </p>
                <p className="text-orange-300/80 font-mono text-sm mb-6">{EXPERIENCES[0].year}</p>
                <p className="text-gray-400 leading-relaxed">
                  <strong className="text-white">Focus:</strong> {EXPERIENCES[0].description}
                </p>
              </ElectricCard>
            </div>
            
            <div className="h-full">
              <ElectricCard number="02" title="INTERNSHIP" color="#f967fb" delay="0.2s">
                <p className="text-xl font-bold text-white mb-2">
                  {EXPERIENCES[1].organization}
                </p>
                <p className="text-pink-300/80 font-mono text-sm mb-6">{EXPERIENCES[1].year}</p>
                <p className="text-gray-400 leading-relaxed">
                  {EXPERIENCES[1].description}
                </p>
              </ElectricCard>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="container mx-auto px-4 py-20">
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-16 flex items-end text-right justify-end">
            PROJECT_LAB <span className="text-blue-500 ml-2 text-6xl">/</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <div 
                key={project.id}
                className="glass-panel rounded-2xl p-8 hover:border-white/30 transition-all duration-300 group flex flex-col"
              >
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs font-mono bg-white/10 px-2 py-1 rounded text-blue-200">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{project.description}</p>
                </div>
                
                <div className="mt-auto flex flex-col gap-4">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center text-sm font-bold text-white hover:translate-x-2 transition-transform"
                  >
                    VIEW SOURCE <span className="ml-2">&rarr;</span>
                  </a>
                  <button
                    onClick={() => handleExplain(project)}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 font-bold text-sm hover:shadow-[0_0_20px_rgba(96,165,250,0.6)] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <span>✨</span> ASK GEMINI AI TO EXPLAIN
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-32 border-t border-white/10 bg-black/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-mono text-5xl md:text-8xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">
              GET IN TOUCH
            </h2>
            <p className="text-xl text-gray-500 mb-12 max-w-xl mx-auto">
              Open for collaborations on Deep Learning and Computer Vision research.
            </p>
            <a 
              href="mailto:2111276304@qq.com"
              className="inline-block px-12 py-4 bg-white text-black font-bold text-xl rounded-full hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300"
            >
              2111276304@qq.com
            </a>
          </div>
        </section>

        <footer className="py-8 text-center border-t border-white/5 text-gray-600 font-mono text-xs">
          &copy; 2025 YIHANG LU. POWERED BY REACT & GEMINI 2.5 FLASH.
        </footer>
      </main>

      <ProjectModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={activeProjectTitle}
        content={modalContent}
        isLoading={modalLoading}
      />
    </div>
  );
};

export default App;