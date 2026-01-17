
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "h-8 w-auto" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="20" fill="#B45309"/>
        <path d="M20 8L24.5 17.5H15.5L20 8Z" fill="white"/>
        <path d="M10 28C10 24 14.4772 21 20 21C25.5228 21 30 24 30 28" stroke="white" strokeWidth="2"/>
        <circle cx="20" cy="16" r="3" fill="white"/>
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-xl font-serif font-bold tracking-tight text-amber-800">NANNILAM AASHAR</span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold">Event Management</span>
      </div>
    </div>
  );
};

export default Logo;
