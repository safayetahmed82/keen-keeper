import React from 'react'
import { Home, RotateCcw, Leaf } from "lucide-react";

const ErrorPage = () => {
  return (
   
        
    <div className="min-h-screen bg-[#1f4a3d] text-white flex items-center justify-center px-4 sm:px-8 relative overflow-hidden">
      <div className="relative text-center max-w-lg mx-auto">
        {/* signature element: a "wilted" 404 with a falling leaf */}
        <div className="relative inline-block mb-6 sm:mb-8">
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-extrabold tracking-tight leading-none">
            4
            <span className="relative inline-block">
              0
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-emerald-300 animate-[fall_2.5s_ease-in-out_infinite]"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </span>
            4
          </h1>
          <style>{`
            @keyframes fall {
              0%   { transform: translate(-50%, -6px) rotate(0deg); opacity: 1; }
              50%  { transform: translate(-50%, 6px) rotate(15deg); opacity: 0.7; }
              100% { transform: translate(-50%, -6px) rotate(0deg); opacity: 1; }
            }
          `}</style>
        </div>
 
        <p className="text-emerald-300 font-semibold text-sm sm:text-base mb-2 tracking-wide uppercase">
          Shelf empty
        </p>
        <h2 className="text-xl sm:text-2xl font-bold mb-3">
          This connection wandered off
        </h2>
        <p className="text-white/70 text-sm sm:text-base mb-8 max-w-sm mx-auto">
          The page you're looking for isn't on the shelf. It may have been
          moved, renamed, or never existed here.
        </p>
 
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/"
            className="btn bg-white text-[#1f4a3d] hover:bg-white/90 border-none gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5Z" />
            </svg>
            Back to home
          </a>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-outline text-white border-white/40 hover:bg-white/10 hover:border-white gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 1 3 6.7" />
              <path d="M3 21v-6h6" />
            </svg>
            Try again
          </button>
        </div>
 
        <p className="mt-10 text-xs text-white/40">
          Error code: 404 · KeenKeeper
        </p>
      </div>
    </div>
  )
}

export default ErrorPage