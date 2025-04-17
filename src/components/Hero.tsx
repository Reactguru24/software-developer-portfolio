
import React from 'react';
import { Button } from "@/components/ui/button";
import { DownloadIcon } from '@/assets/icons';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-20 flex items-center relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80')",
          filter: "brightness(0.3)"
        }}
      ></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 mt-16">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <p className="text-portfolio-purple font-medium mb-2 tracking-wider animate-fade-in">FULLSTACK DEVELOPER</p>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Hello, I'm <span className="text-gradient">Kelvin Walanda</span>
          </h1>
          
          <div className="overflow-hidden mb-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <p className="typing-container typing-text text-xl sm:text-2xl text-gray-300">
              Building extraordinary web experiences
            </p>
          </div>
          
          <p className="text-lg text-gray-300 max-w-2xl mb-8 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            I craft responsive websites and web applications that deliver exceptional user experiences. Specializing in both frontend and backend development to create complete, scalable solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.8s" }}>
            <Button size="lg" className="bg-portfolio-purple hover:bg-portfolio-darkpurple text-white">
              View My Work
            </Button>
            <Button variant="outline" size="lg" className="border-portfolio-purple text-white hover:bg-portfolio-purple/20">
              <DownloadIcon className="mr-2 h-4 w-4" />
              Download CV
            </Button>
          </div>

          {/* Scroll Down Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce hidden md:flex">
            <span className="text-sm text-gray-400 mb-2">Scroll Down</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
