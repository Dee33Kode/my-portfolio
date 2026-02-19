import React, { useState } from 'react';
import { Link } from 'react-scroll'; // Import from react-scroll
import Button from '../ui/Button'; 
import Logo from '../ui/Logo';
import { GiHamburgerMenu } from "react-icons/gi";
import { FaTimes } from "react-icons/fa";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navLinks = [
    { name: "Home", to: "home" }, // Changed 'href' to 'to' target ID
    { name: "About", to: "about" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <header className='fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/10'>
      <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
        
        {/* Logo can still use anchor or Link depending on preference */}
        <a href="/" className="hover:opacity-80 transition-opacity flex items-center">
           <Logo className="w-25 h-auto" />
        </a>

        <nav className='hidden md:block'>
            <ul className='flex items-center gap-8 font-medium text-gray-400'>
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.to} 
                      smooth={true} 
                      duration={500} 
                      offset={-100} // Adjusts for your fixed header height!
                      className='cursor-pointer hover:text-green-400 hover:scale-105 transition-all duration-300 ease-in-out'
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
            </ul>
        </nav>
        
        {/* ... rest of your button and hamburger code ... */}

      </div>
    </header>
  )
}

export default Header;