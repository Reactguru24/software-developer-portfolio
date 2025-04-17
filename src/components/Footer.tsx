
import React from 'react';
import { GithubIcon, LinkedInIcon, TwitterIcon } from '@/assets/icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-portfolio-blue/80 py-10 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <a href="#home" className="text-2xl font-bold text-gradient">
              Kelvin Walanda
            </a>
            <p className="text-gray-400 mt-2">Fullstack Developer</p>
          </div>
          
          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-6 md:mb-0">
            <a href="#home" className="text-white/80 hover:text-white transition-colors">Home</a>
            <a href="#about" className="text-white/80 hover:text-white transition-colors">About</a>
            <a href="#projects" className="text-white/80 hover:text-white transition-colors">Projects</a>
            <a href="#services" className="text-white/80 hover:text-white transition-colors">Services</a>
            <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
          </div>
          
          {/* Social Media Icons */}
          <div className="flex gap-4">
            <a 
              href="https://github.com/kelvinwalanda" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-portfolio-purple p-2 rounded-full transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a 
              href="https://linkedin.com/in/kelvinwalanda" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-portfolio-purple p-2 rounded-full transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a 
              href="https://twitter.com/kelvinwalanda" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-portfolio-purple p-2 rounded-full transition-colors"
              aria-label="Twitter"
            >
              <TwitterIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        {/* Copyright and Links */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Kelvin Walanda. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
