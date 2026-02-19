import React from 'react'
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaGithub, FaGraduationCap, FaBriefcase, FaLaptopCode } from "react-icons/fa";
import { SiTailwindcss, SiFigma } from "react-icons/si";

const About = () => {
  // --- 1. SKILLS DATA ---
  const skills = [
    {
      name: "React",
      icon: <FaReact className="group-hover:text-blue-400 transition-colors duration-300" />,
      desc: "Building scalable, component-based interactive UIs.",
    },
    {
      name: "JavaScript",
      icon: <FaJs className="group-hover:text-yellow-400 transition-colors duration-300" />,
      desc: "Writing clean logic for dynamic functionality.",
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="group-hover:text-cyan-400 transition-colors duration-300" />,
      desc: "Rapidly styling responsive, modern layouts.",
    },
    {
      name: "HTML5",
      icon: <FaHtml5 className="group-hover:text-orange-500 transition-colors duration-300" />,
      desc: "Structuring accessible and semantic web content.",
    },
    {
      name: "CSS3",
      icon: <FaCss3Alt className="group-hover:text-blue-500 transition-colors duration-300" />,
      desc: "Crafting beautiful animations and layouts.",
    },
    {
      name: "Figma",
      icon: <SiFigma className="group-hover:text-pink-500 transition-colors duration-300" />,
      desc: "Collaborating on design systems and prototyping.",
    },
    {
      name: "GitHub",
      icon: <FaGithub className="group-hover:text-white transition-colors duration-300" />,
      desc: "Version control and open-source collaboration.",
    },
  ];

  // --- 2. TIMELINE DATA (Updated with your Info) ---
  const timeline = [
    {
      year: "2023 - Present", // Adjust year if needed
      title: "Frontend Developer (Intern)",
      place: "Kode10x",
      desc: "Completed intensive training in the MERN stack. Currently working as an intern, building real-world projects and collaborating with senior developers to build scalable web applications.",
      icon: <FaLaptopCode />,
      type: "Experience"
    },
    {
      year: "2023 - Present",
      title: "Freelance Web Developer",
      place: "Remote / Lagos",
      desc: "Specializing in UI design and frontend development. I help businesses and individuals establish their online presence with responsive, high-performance websites.",
      icon: <FaBriefcase />,
      type: "Work"
    },
    {
      year: "2017 - 2023",
      title: "Secondary School Education",
      place: "Badagry Grammar School, Lagos",
      desc: "Developed a strong foundation in logical thinking and sciences. Active participant in science clubs which sparked my interest in technology and problem-solving.",
      icon: <FaGraduationCap />,
      type: "Education"
    }
  ];

  return (
    // BACKGROUND: Deep Black (#050505)
    <div className="bg-[#050505] text-white py-20 px-6 relative overflow-hidden" id="about">
      
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute top-1/2 left-[-10%] w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- SECTION 1: ABOUT TEXT --- */}
        <div className="flex flex-col lg:flex-row gap-12 items-start mb-24">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-black mb-6 relative inline-block text-white">
              About Me
              <svg className="absolute w-full h-3 -bottom-2 left-0 text-green-500" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7501 5.52482 52.8443 3.75437 89.1937 3.88755C125.543 4.02074 153.283 5.85833 198.001 2.00001" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
            </h2>
          </div>

          <div className="lg:w-2/3 space-y-6 text-lg text-gray-400 leading-relaxed font-medium">
            <p>
              I'm <span className="text-white font-bold">Daniel</span>, a frontend developer obsessed with the details. 
              I don't just write code; I build experiences. 
              With a strong foundation in the core web trio (HTML, CSS, JS) and a focus on 
              <span className="bg-green-900/20 border border-green-500/30 text-green-400 px-2 py-1 rounded mx-1 font-bold text-base">React</span>, 
              I enjoy transforming static designs into fluid, responsive applications.
            </p>
            <p>
              Whether it’s untangling complex logic or perfecting a pixel-perfect layout, 
              I approach every challenge with curiosity and a drive for clean, efficient code.
            </p>
          </div>
        </div>

        {/* --- SECTION 2: SKILLS --- */}
        <div className="mb-24">
          <h3 className="text-3xl font-bold text-center mb-12 flex items-center justify-center gap-3 text-white">
            <span className="w-12 h-1 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></span>
            Technical Arsenal
            <span className="w-12 h-1 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-green-500/50 hover:shadow-[0_0_20px_-5px_rgba(34,197,94,0.2)] hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="bg-zinc-800 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 text-3xl text-gray-400">
                  {skill.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{skill.name}</h4>
                <p className="text-sm text-gray-400 font-medium leading-relaxed">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 3: MY JOURNEY (TIMELINE) --- */}
        <div>
            <h3 className="text-3xl font-bold text-center mb-16 flex items-center justify-center gap-3 text-white">
                <span className="w-12 h-1 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></span>
                My Journey
                <span className="w-12 h-1 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></span>
            </h3>

            <div className="max-w-3xl mx-auto relative">
                
                {/* Vertical Line */}
                <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-zinc-800"></div>

                <div className="space-y-12">
                  {timeline.map((item, index) => (
                      <div key={index} className="relative pl-16 group">
                          
                          {/* Timeline Dot */}
                          <div className="absolute left-[10px] top-1 w-5 h-5 bg-black border-2 border-green-500 rounded-full z-10 group-hover:bg-green-500 group-hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300"></div>

                          {/* Content Card */}
                          <div className="flex flex-col sm:flex-row gap-4 items-start bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800 hover:border-green-500/30 transition-all duration-300">
                              
                              <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded-full border border-green-500/20">
                                        {item.year}
                                    </span>
                                    <span className="text-zinc-500 text-xs uppercase tracking-wider font-bold">
                                      {item.type}
                                    </span>
                                  </div>
                                  
                                  <h4 className="text-xl font-bold text-white mb-1">
                                      {item.title}
                                  </h4>
                                  <p className="text-gray-400 text-sm font-semibold mb-3 flex items-center gap-2">
                                    {item.place}
                                  </p>
                                  
                                  <p className="text-gray-500 text-sm leading-relaxed">
                                      {item.desc}
                                  </p>
                              </div>

                              {/* Icon */}
                              <div className="text-3xl text-zinc-700 group-hover:text-green-500/50 transition-colors">
                                  {item.icon}
                              </div>

                          </div>
                      </div>
                  ))}
                </div>
            </div>
        </div>

      </div>
    </div>
  )
}

export default About