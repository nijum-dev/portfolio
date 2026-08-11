"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation({ name, isProjectPage = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  
  // Close menu on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl rounded-full bg-surface/80 dark:bg-surface/80 backdrop-blur-xl border border-outline-variant/30 shadow-[0_0_30px_rgba(0,102,255,0.1)] flex justify-between items-center px-8 py-3 z-50">
        <Link className="font-display-lg text-headline-md tracking-tighter text-on-surface dark:text-on-surface" href="/">
          {name.toUpperCase()}
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          {isProjectPage ? (
            <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="/#work">
              Back to Projects
            </Link>
          ) : (
            <>
              <a className="font-body-md text-body-md text-primary dark:text-primary font-bold border-b-2 border-primary pb-1" href="#work">Work</a>
              <a className="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors hover:bg-primary/10 transition-all duration-300 px-3 py-1 rounded-md" href="#services">Services</a>
              <a className="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors hover:bg-primary/10 transition-all duration-300 px-3 py-1 rounded-md" href="#about">About</a>
              <a className="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors hover:bg-primary/10 transition-all duration-300 px-3 py-1 rounded-md" href="#contact">Contact</a>
            </>
          )}
        </div>
        
        {isProjectPage ? (
          <Link href="/" className="hidden md:flex bg-surface-variant text-on-surface px-6 py-2 rounded-full font-body-md font-semibold hover:bg-surface-bright transition-colors">
            Home
          </Link>
        ) : (
          <a href="#contact" className="hidden md:flex items-center justify-center bg-primary text-on-primary px-6 py-2 rounded-full font-body-md font-semibold hover:opacity-90 transition-opacity btn-primary-glow scale-95 active:scale-90 transition-transform">
            Hire Me
          </a>
        )}
        
        <button className="md:hidden text-on-surface" onClick={toggleMenu}>
          <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed inset-0 bg-[#0c0e12]/95 backdrop-blur-xl z-40 transition-transform duration-300 flex flex-col items-center justify-center gap-8 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        {isProjectPage ? (
          <>
            <Link className="text-2xl font-bold text-on-surface hover:text-primary transition-colors" href="/#work" onClick={toggleMenu}>
              Back to Projects
            </Link>
            <Link href="/" className="bg-surface-variant text-on-surface px-8 py-3 rounded-full font-body-md font-semibold hover:bg-surface-bright transition-colors" onClick={toggleMenu}>
              Home
            </Link>
          </>
        ) : (
          <>
            <a className="text-2xl font-bold text-on-surface hover:text-primary transition-colors" href="#work" onClick={toggleMenu}>Work</a>
            <a className="text-2xl font-bold text-on-surface hover:text-primary transition-colors" href="#services" onClick={toggleMenu}>Services</a>
            <a className="text-2xl font-bold text-on-surface hover:text-primary transition-colors" href="#about" onClick={toggleMenu}>About</a>
            <a className="text-2xl font-bold text-on-surface hover:text-primary transition-colors" href="#contact" onClick={toggleMenu}>Contact</a>
            <a href="#contact" className="mt-4 bg-primary text-on-primary px-8 py-3 rounded-full font-body-md font-semibold hover:opacity-90 transition-opacity btn-primary-glow" onClick={toggleMenu}>
              Hire Me
            </a>
          </>
        )}
      </div>
    </>
  );
}
