import React from 'react'
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane, FaFacebook, FaInstagram, FaTwitter, FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div id="contact" className="bg-[#050505] text-white py-20 px-6 relative overflow-hidden">
      
      {/* Background Glow (Bottom Right) */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6 inline-block relative">
            Let's Connect
            {/* Green Underline SVG */}
            <svg className="absolute w-full h-3 -bottom-2 left-0 text-green-500" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7501 5.52482 52.8443 3.75437 89.1937 3.88755C125.543 4.02074 153.283 5.85833 198.001 2.00001" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-4">
            Have a project in mind or just want to chat tech? Drop me a message. 
            I'm currently <span className="text-green-400 font-bold">available</span> for new opportunities.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start justify-center">
          
          {/* --- LEFT: CONTACT INFO CARD --- */}
          <div className="w-full md:w-5/12 bg-zinc-900/50 backdrop-blur-md p-8 rounded-3xl border border-zinc-800 shadow-xl">
            
            <h3 className="text-2xl font-bold mb-6">Contact Info</h3>
            
            <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4 group cursor-pointer">
                <div className="bg-zinc-800 p-3 rounded-xl text-green-400 text-xl group-hover:bg-green-500 group-hover:text-black transition-all duration-300">
                    <FaEnvelope />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email</h4>
                    <a href="mailto:iheyinnadaniel91@gmail.com" className="text-lg font-semibold hover:text-green-400 transition-colors break-all">
                    iheyinnadaniel91@gmail.com
                    </a>
                </div>
                </div>

                {/* Phone Number (NEW) */}
                <div className="flex items-start gap-4 group cursor-pointer">
                <div className="bg-zinc-800 p-3 rounded-xl text-green-400 text-xl group-hover:bg-green-500 group-hover:text-black transition-all duration-300">
                    <FaPhoneAlt />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Phone</h4>
                    <a href="tel:09166147309" className="text-lg font-semibold hover:text-green-400 transition-colors">
                    0916 614 7309
                    </a>
                </div>
                </div>
            </div>

            {/* Socials Section */}
            <div className="mt-10">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Socials</h4>
              <div className="flex gap-3 flex-wrap">
                
                {/* LinkedIn */}
                <a 
                  href="https://www.linkedin.com/in/daniel-iheyinna-99299734" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-zinc-800 border border-zinc-700 text-gray-400 rounded-full flex items-center justify-center font-bold hover:border-blue-500 hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                   <FaLinkedin size={18} />
                </a>

                {/* GitHub */}
                <a 
                  href="https://github.com/Dee33Kode" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-zinc-800 border border-zinc-700 text-gray-400 rounded-full flex items-center justify-center font-bold hover:border-white hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                   <FaGithub size={18} />
                </a>

                {/* Facebook */}
                <a 
                  href="https://www.facebook.com/profile.php?id=61578343028239" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-zinc-800 border border-zinc-700 text-gray-400 rounded-full flex items-center justify-center font-bold hover:border-blue-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                   <FaFacebook size={18} />
                </a>

                {/* Instagram (NEW) */}
                <a 
                  href="https://www.instagram.com/dee_dan33?igsh=OXhxZHhzOWpoemVh" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-zinc-800 border border-zinc-700 text-gray-400 rounded-full flex items-center justify-center font-bold hover:border-pink-500 hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                   <FaInstagram size={18} />
                </a>

                {/* Twitter / X (NEW) */}
                <a 
                  href="https://x.com/BigDee331" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-zinc-800 border border-zinc-700 text-gray-400 rounded-full flex items-center justify-center font-bold hover:border-sky-500 hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                   <FaTwitter size={18} />
                </a>

              </div>
            </div>
          </div>

          {/* --- RIGHT: THE FORM (CONNECTED TO FORMSPREE) --- */}
          <form 
            action="https://formspree.io/f/mykewdwb" 
            method="POST" 
            className="w-full md:w-7/12 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Name Input */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Name</label>
                <input 
                  type="text" 
                  name="name" // REQUIRED for Formspree
                  required
                  placeholder="Harry Dan" 
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-zinc-600"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email</label>
                <input 
                  type="email" 
                  name="email" // REQUIRED for Formspree
                  required
                  placeholder="dee@gmail.com" 
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-zinc-600"
                />
              </div>
            </div>

            {/* Message Input */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Message</label>
              <textarea 
                name="message" // REQUIRED for Formspree
                required
                rows="5" 
                placeholder="Tell me about your project..." 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-zinc-600 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button type="submit" className="w-full bg-green-600 text-black font-bold py-4 rounded-xl hover:bg-green-500 hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all duration-300 flex items-center justify-center gap-2">
              <FaPaperPlane /> Send Message
            </button>
          </form>

        </div>
      </div>

      {/* --- FOOTER --- */}
      <footer className="mt-20 pt-8 border-t border-white/10 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} <span className="text-white font-bold">Daniel.</span> All rights reserved.
        </p>
        <p className="text-zinc-600 text-xs mt-2">
          Built with React & Tailwind CSS
        </p>
      </footer>
    </div>
  )
}

export default Contact