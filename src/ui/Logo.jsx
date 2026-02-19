import React from 'react';

const Logo = ({ className = "h-8" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* 
         UPDATED LOGO: "Dee"
         - Removed "Big"
         - Adjusted ViewBox to fit the shorter text
         - Added Neon Green Dots to BOTH 'e's for balance
      */}
      <svg 
        viewBox="0 0 120 60" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMinYMid meet"
      >
        {/* --- THE TEXT --- */}
        
        {/* Letter "D" */}
        <text x="0" y="45" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="48" fill="white">
          D
        </text>
        
        {/* First "e" */}
        <text x="40" y="45" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="48" fill="white">
          e
        </text>

        {/* Second "e" */}
        <text x="75" y="45" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="48" fill="white">
          e
        </text>

        {/* --- THE NEON GREEN DOTS --- */}
        
        {/* Dots for the FIRST 'e' */}
        <rect x="43" y="12" width="6" height="6" fill="#22c55e" className="animate-pulse" />
        <rect x="53" y="12" width="6" height="6" fill="#22c55e" className="animate-pulse" />

        {/* Dots for the SECOND 'e' */}
        <rect x="78" y="12" width="6" height="6" fill="#22c55e" className="animate-pulse" style={{ animationDelay: '0.1s' }} />
        <rect x="88" y="12" width="6" height="6" fill="#22c55e" className="animate-pulse" style={{ animationDelay: '0.1s' }} />

      </svg>
    </div>
  );
};

export default Logo;