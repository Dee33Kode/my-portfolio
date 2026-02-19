import React from 'react'
import project from '../../assets/Chakta.png'
import todo from '../../assets/todo.png'
import img from '../../assets/represent-1.webp'
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Project = () => {

  const projects = [
    {
      title: "Chakta Clone",
      image: project,
      desc: "A high-fidelity clone of the Chakta landing page. Features a fully responsive layout and semantic markup.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      githubLink: "#",
      liveLink: "https://project-teal-beta.vercel.app/"
    },
    {
      title: "TaskMaster",
      image: todo,
      desc: "A functional task management app with local storage integration. Users can add, edit, and delete tasks in real-time.",
      tech: ["React", "Tailwind CSS", "LocalStorage"],
      githubLink: "#",
      liveLink: "https://to-do-list-ivory-eta-95.vercel.app/"
    },
    {
      title: "E-Commerce Dash",
      image: img,
      desc: "Currently under development. A comprehensive dashboard for managing products and orders.",
      tech: ["React", "API Integration"],
      githubLink: "#",
      liveLink: "#",
      isComingSoon: true
    }
  ];

  return (
    // Background: Same Black (#050505) to blend seamlessly
    <div className="bg-[#050505] text-white py-20 px-6" id="projects">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-black mb-12 relative inline-block text-white">
          Featured Projects
          <svg className="absolute w-1/2 h-3 -bottom-2 left-0 text-green-500" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7501 5.52482 52.8443 3.75437 89.1937 3.88755C125.543 4.02074 153.283 5.85833 198.001 2.00001" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
        </h2>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {projects.map((proj, index) => (
            <div 
              key={index}
              // Dark Card: bg-zinc-900 with a subtle border
              className="group bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-green-500/50 hover:shadow-[0_0_20px_-5px_rgba(34,197,94,0.3)] hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  className={`w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100 ${proj.isComingSoon ? 'grayscale blur-[2px]' : ''}`} 
                />
                
                {proj.isComingSoon && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                    <span className="bg-zinc-800 text-green-400 border border-green-500/30 px-4 py-1 font-bold rounded-full text-sm shadow-lg">
                      Coming Soon
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-1">
                
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors">
                    {proj.title}
                  </h3>
                </div>

                {/* Tech Badges: Dark bg, Green text */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {proj.tech.map((t, i) => (
                    <span key={i} className="text-xs font-bold px-2 py-1 bg-green-900/20 text-green-400 border border-green-500/20 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>

                <p className="text-gray-400 mb-6 text-sm leading-relaxed flex-1">
                  {proj.desc}
                </p>

                <div className="flex gap-4 mt-auto">
                  <a 
                    href={proj.githubLink} 
                    className="flex-1 flex items-center justify-center gap-2 bg-zinc-800 text-white py-3 rounded-xl font-bold text-sm hover:bg-white hover:text-black transition-colors"
                  >
                    <FaGithub size={16} /> Code
                  </a>
                  
                  <a 
                    href={proj.liveLink} 
                    className={`flex-1 flex items-center justify-center gap-2 border border-green-500/50 text-green-400 py-3 rounded-xl font-bold text-sm transition-all
                      ${proj.isComingSoon 
                        ? 'opacity-50 cursor-not-allowed' 
                        : 'hover:bg-green-500 hover:text-black'
                      }`}
                  >
                    <FaExternalLinkAlt size={14} /> Live Demo
                  </a>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default Project