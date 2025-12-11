"use client"

import StaggeredMenu from './StaggeredMenu';

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'Gallery', ariaLabel: 'View event gallery', link: '/gallery' }
];

export default function Navbar() {

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg">
        <div className="w-full pl-4 sm:pl-6 pr-4 sm:pr-6 py-2.5 sm:py-3 flex items-center justify-between relative">
          {/* Left: 4 Logo Placeholders */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
            <div className="w-12 h-12 sm:w-15 sm:h-15 md:w-18 md:h-18 bg-white rounded-full flex items-center justify-center overflow-hidden p-1.5 shadow-sm hover:shadow-md transition-shadow">
              <img src="/logos/aicte logo.jpg" alt="AICTE" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="w-12 h-12 sm:w-15 sm:h-15 md:w-18 md:h-18 bg-white rounded-full flex items-center justify-center overflow-hidden p-1.5 shadow-sm hover:shadow-md transition-shadow">
              <img src="/logos/atal logo.jpg" alt="ATAL" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="w-12 h-12 sm:w-15 sm:h-15 md:w-18 md:h-18 bg-white rounded-full flex items-center justify-center overflow-hidden p-1.5 shadow-sm hover:shadow-md transition-shadow">
              <img src="/logos/apsit logo (2).png" alt="APSIT" className="w-full h-full object-contain" />
            </div>
            <div className="w-12 h-12 sm:w-15 sm:h-15 md:w-18 md:h-18 bg-white rounded-full flex items-center justify-center overflow-hidden p-1.5 shadow-sm hover:shadow-md transition-shadow">
              <img src="/logos/aiml logo.png" alt="AI & ML" className="w-full h-full object-contain" />
            </div>
          </div>
          
        </div>
      </nav>
      
      {/* Staggered Menu - rendered outside navbar for full screen */}
      <StaggeredMenu
        position="right"
        items={menuItems}
        menuButtonColor="#fff"
        openMenuButtonColor="#000"
        changeMenuColorOnOpen={true}
        colors={['#1a1a2e', '#16213e', '#0f3460']}
        accentColor="#5227FF"
        closeOnClickAway={true}
      />
    </>
  )
}
