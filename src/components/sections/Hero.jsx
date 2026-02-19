import React from 'react'
import Button from '../../ui/Button' 
import pics from '../../assets/dee.jpg'
import { PiHandWavingFill, PiRocketLaunchFill } from "react-icons/pi";
import { FaLinkedin, FaArrowDown } from "react-icons/fa"; // Changed Icons
import { RiTailwindCssFill, RiCodeBoxLine } from "react-icons/ri";
import { FaReact, FaJs } from "react-icons/fa";

const Hero = () => {
  return (
    // Added pt-32 to fix the overlapping header issue
    <div className='min-h-screen bg-[#050505] text-white flex items-center justify-center px-6 pt-32 pb-12 relative overflow-hidden' id="home">
      
      {/* ... (Keep your existing background glows here) ... */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-16 z-10 relative">
        
        {/* ================= LEFT: TEXT ================= */}
        <div className="flex-1 text-center lg:text-left space-y-8">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-green-500/30 text-green-400 text-sm font-bold uppercase tracking-wider mx-auto lg:mx-0">
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></span>
             Available for new projects
          </div>

          {/* Main Heading */}
          <div className="relative">
            <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Daniel</span> <br />
              <span className="relative inline-block">
                Frontend
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-green-500" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7501 5.52482 52.8443 3.75437 89.1937 3.88755C125.543 4.02074 153.283 5.85833 198.001 2.00001" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
              </span> <br />
              Developer.
            </h1>
            <PiHandWavingFill className="hidden lg:block absolute top-0 -right-12 text-6xl text-yellow-400 animate-bounce" />
          </div>

          {/* Description */}
          <p className="text-lg lg:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            I craft responsive, pixel-perfect user interfaces using 
            <span className="text-green-400 font-bold mx-1">React</span> 
            & 
            <span className="text-green-400 font-bold mx-1">Tailwind</span>. 
            Building modern, dark-mode ready web experiences.
          </p>

          {/* --- UPDATED BUTTONS --- */}
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            
            {/* 1. HIRE ME -> Goes to LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/daniel-iheyinna-992997346/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 text-black px-8 py-4 text-lg font-bold rounded-xl shadow-[0_0_20px_-5px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_-5px_rgba(34,197,94,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              Hire Me <FaLinkedin className="text-xl"/>
            </a>

            {/* 2. VIEW PROJECTS -> Scrolls Down */}
            <a 
              href="#projects" 
              className="group flex items-center gap-2 text-white font-bold px-6 py-4 rounded-xl border border-zinc-700 hover:border-green-500 hover:text-green-400 transition-all bg-zinc-900/50"
            >
              View Projects <FaArrowDown className="group-hover:translate-y-1 transition-transform duration-300 text-sm" />
            </a>

          </div>

          {/* Tech Stack */}
          <div className="pt-8 flex flex-col sm:flex-row items-center gap-4 text-gray-500 text-sm font-semibold">
             <span className="text-zinc-500">CORE STACK:</span>
             <div className="flex gap-4 text-3xl">
                <div className="flex items-center gap-2 group cursor-pointer text-gray-400 hover:text-white transition-colors">
                    <FaReact className="group-hover:text-green-400 transition-colors"/>
                </div>
                <div className="h-8 w-px bg-zinc-800"></div>
                <div className="flex items-center gap-2 group cursor-pointer text-gray-400 hover:text-white transition-colors">
                    <FaJs className="group-hover:text-green-400 transition-colors"/>
                </div>
                <div className="h-8 w-px bg-zinc-800"></div>
                <div className="flex items-center gap-2 group cursor-pointer text-gray-400 hover:text-white transition-colors">
                    <RiTailwindCssFill className="group-hover:text-green-400 transition-colors"/>
                </div>
             </div>
          </div>
        </div>

        {/* ================= RIGHT: IMAGE (Keep your existing code) ================= */}
        <div className="flex-1 flex justify-center lg:justify-end relative perspective-1000">
            {/* ... Keep the image card code exactly as you had it ... */}
            <div className="absolute top-4 right-4 lg:right-8 w-80 h-96 lg:w-[400px] lg:h-[500px] bg-zinc-800 rounded-[2rem] rotate-6 opacity-40 scale-95 border border-zinc-700"></div>
            
            <div className="relative w-80 h-96 lg:w-[400px] lg:h-[500px] bg-[#0a0a0a] p-2 rounded-[2rem] shadow-2xl -rotate-3 hover:rotate-0 transition-all duration-500 ease-out z-20 group border border-zinc-800 hover:border-green-500/50">
              <div className="w-full h-full rounded-[1.8rem] overflow-hidden relative bg-zinc-900">
                <img src={pics} alt="Daniel" className="w-full h-full object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              </div>
              <div className="absolute top-10 -left-12 lg:-left-16 bg-zinc-900/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-zinc-700 flex items-center gap-4 animate-float">
                <div className="bg-green-500 p-3 rounded-xl text-black text-2xl shadow-[0_0_15px_rgba(34,197,94,0.5)]">
                  <PiRocketLaunchFill />
                </div>
                <div className="text-left">
                  <h3 className="text-3xl font-black text-white leading-none">5+</h3>
                  <p className="text-xs font-bold text-green-400 uppercase tracking-wider mt-1">Projects Built</p>
                </div>
              </div>
              <div className="absolute bottom-8 -right-6 bg-zinc-900 text-white p-4 rounded-xl shadow-xl border border-green-500/30 flex items-center gap-3">
                 <RiCodeBoxLine className="text-2xl text-green-400" />
                 <div>
                    <p className="text-xs text-zinc-400 font-medium">Stack</p>
                    <p className="text-sm font-bold">React & Tailwind</p>
                 </div>
              </div>
            </div>
        </div>

      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

export default Hero;