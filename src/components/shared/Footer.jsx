import React from 'react'

const Footer = () => {
  return (
      <footer className="bg-[#1f4a3d] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-14 text-center">
        {/* Brand */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
          Keen<span className="font-normal">Keeper</span>
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-white/70 max-w-md mx-auto">
          Your personal shelf of meaningful connections. Browse, tend, and
          nurture the relationships that matter most.
        </p>
 
        {/* Social links */}
        <div className="mt-8 sm:mt-10">
          <p className="text-sm sm:text-base font-semibold text-emerald-300 mb-3 sm:mb-4">
            Social Links
          </p>
          <div className="flex justify-center gap-3 sm:gap-4">
            {/* Instagram icon */}
            <a
              href="#"
              aria-label="Instagram"
              className="btn btn-circle btn-sm sm:btn-md bg-white text-[#1f4a3d] border-none hover:bg-white/90"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
 
            {/* Facebook icon */}
            <a
              href="#"
              aria-label="Facebook"
              className="btn btn-circle btn-sm sm:btn-md bg-white text-[#1f4a3d] border-none hover:bg-white/90"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.5c0-.87.24-1.5 1.53-1.5H16.5V4.3c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9V10.5H8v3h2.42V21h3.08Z" />
              </svg>
            </a>
 
            {/* Twitter / X icon */}
            <a
              href="#"
              aria-label="Twitter / X"
              className="btn btn-circle btn-sm sm:btn-md bg-white text-[#1f4a3d] border-none hover:bg-white/90"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 4l7.5 9.5L4.5 20H7l5-5.5L16 20h4l-8-10L19.5 4H17l-4.7 5.2L8.5 4H4Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
 
      {/* Bottom bar */}
      <div className="border-t border-white/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0 text-xs sm:text-sm text-white/60">
          <p>© 2026 KeenKeeper. All rights reserved.</p>
          <div className="flex gap-4 sm:gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
 
      <div className="h-1 bg-emerald-400" />
    </footer>
  )
}

export default Footer