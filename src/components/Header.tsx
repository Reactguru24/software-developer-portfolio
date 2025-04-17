
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { GithubIcon, LinkedInIcon, TwitterIcon } from '@/assets/icons';

interface NavLink {
  name: string;
  href: string;
}

const navLinks: NavLink[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3 glass-effect' : 'py-5 bg-transparent'}`}>
      <div className="container mx-auto flex justify-between items-center px-4">
        <a href="#home" className="flex items-center gap-2">
          <span className="text-xl font-bold text-gradient">Kelvin Walanda</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-white/90 hover:text-white hover:underline decoration-portfolio-purple decoration-2 underline-offset-8 transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="hidden md:flex items-center gap-4">
          <a href="https://github.com/kelvinwalanda" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
            <GithubIcon className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/kelvinwalanda" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
            <LinkedInIcon className="w-5 h-5" />
          </a>
          <a href="https://twitter.com/kelvinwalanda" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
            <TwitterIcon className="w-5 h-5" />
          </a>
        </div>

        {/* Mobile Navigation Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-effect animate-fade-in">
          <nav className="flex flex-col p-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="py-2 text-white/90 hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-4 mt-4 justify-center">
              <a href="https://github.com/kelvinwalanda" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
                <GithubIcon className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/kelvinwalanda" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a href="https://twitter.com/kelvinwalanda" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
                <TwitterIcon className="w-5 h-5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
