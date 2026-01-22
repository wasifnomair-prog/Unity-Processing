import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-16 h-16" }) => {
  return (
    <svg viewBox="0 0 220 160" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Unity Processing Logo">
       <defs>
         <path id="textCurve" d="M 75 110 A 35 35 0 1 1 145 110" />
       </defs>
       
       {/* Rainbow Arcs - Outer to Inner */}
       <path d="M 10 110 A 100 100 0 0 1 210 110" fill="none" stroke="#EF4444" strokeWidth="12" strokeLinecap="butt" /> 
       <path d="M 22 110 A 88 88 0 0 1 198 110" fill="none" stroke="#F97316" strokeWidth="12" strokeLinecap="butt" /> 
       <path d="M 34 110 A 76 76 0 0 1 186 110" fill="none" stroke="#EAB308" strokeWidth="12" strokeLinecap="butt" /> 
       <path d="M 46 110 A 64 64 0 0 1 174 110" fill="none" stroke="#22C55E" strokeWidth="12" strokeLinecap="butt" /> 
       <path d="M 58 110 A 52 52 0 0 1 162 110" fill="none" stroke="#3B82F6" strokeWidth="12" strokeLinecap="butt" /> 
       <path d="M 70 110 A 40 40 0 0 1 150 110" fill="none" stroke="#A855F7" strokeWidth="12" strokeLinecap="butt" /> 

       {/* Center Seal Background */}
       <circle cx="110" cy="110" r="42" fill="white" />
       
       {/* Center Seal Border */}
       <circle cx="110" cy="110" r="40" fill="none" stroke="black" strokeWidth="2.5" />
       
       {/* Curved Text: Unity Processing */}
       <text fontSize="10.5" fontWeight="bold" fill="#0EA5E9" letterSpacing="0.5" style={{ textTransform: 'uppercase' }}>
         <textPath href="#textCurve" startOffset="50%" textAnchor="middle">
           Unity Processing
         </textPath>
       </text>

       {/* UP Monogram */}
       <text x="110" y="120" textAnchor="middle" fontSize="32" fontWeight="900" fontFamily="serif" fill="#1a2a3a">UP</text>

       {/* Stars */}
       <g transform="translate(110, 138)" fill="#EF4444">
          <text textAnchor="middle" fontSize="12" letterSpacing="2">★★★★★</text>
       </g>
    </svg>
  );
};