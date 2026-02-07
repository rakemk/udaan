
import React from 'react';

interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 40, showText = false, className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Central Arrow */}
        <path 
          d="M50 15L65 40H55V60H45V40H35L50 15Z" 
          fill="#f97316" 
          className="animate-pulse"
        />
        
        {/* Left Wings (Blue tones) */}
        <path 
          d="M45 45C30 40 15 55 20 75C25 70 35 65 45 68V45Z" 
          fill="#2563eb" 
        />
        <path 
          d="M42 55C32 52 22 62 25 78C30 74 38 70 42 72V55Z" 
          fill="#1d4ed8" 
        />

        {/* Right Wings (Orange/Red tones) */}
        <path 
          d="M55 45C70 40 85 55 80 75C75 70 65 65 55 68V45Z" 
          fill="#fb923c" 
        />
        <path 
          d="M58 55C68 52 78 62 75 78C70 74 62 70 58 72V55Z" 
          fill="#f97316" 
        />
        
        {/* Bottom stylized connector */}
        <circle cx="50" cy="72" r="4" fill="#13ec5b" opacity="0.6" />
      </svg>
      {showText && (
        <h1 className="text-2xl font-black tracking-tighter text-white mt-2 flex items-center">
          UD<span className="text-primary mx-0.5">↑</span>AN
        </h1>
      )}
    </div>
  );
};

export default Logo;
