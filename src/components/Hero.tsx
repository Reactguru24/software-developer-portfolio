
import React from 'react';
import { Button } from "@/components/ui/button";
import { DownloadIcon } from '@/assets/icons';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-20 flex items-center relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80')",
          filter: "brightness(0.3)"
        }}
      ></div>
      
      {/* Animated code patterns overlay */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-repeat" style={{ 
          backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM5Yjg3ZjUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWxpbmUgcG9pbnRzPSIxNiAxOCA2IDkgMTYgMCI+PC9wb2x5bGluZT48L3N2Zz4=')",
          backgroundSize: "50px" 
        }}></div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 mt-10 md:mt-0">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          {/* Profile Image */}
          <div className="md:w-1/3 relative animate-fade-in">
            <div className="relative h-[320px] w-[320px] md:h-[400px] md:w-[400px] rounded-full overflow-hidden border-4 border-portfolio-purple/60 shadow-lg shadow-portfolio-purple/20">
              <img
                src="/lovable-uploads/profile.jpeg"
                alt="Kelvin Walanda"
                className="object-cover object-center h-full w-full"
              />
              
              {/* Overlaying elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-portfolio-blue/80 to-transparent"></div>
              
              {/* Decorative code elements */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-xs text-white/50 font-mono flex items-center justify-center">
                <span className="animate-pulse">&lt;/&gt; Code. Create. Innovate.</span>
              </div>
            </div>
            
            {/* Floating laptop icon */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-portfolio-purple p-4 rounded-full shadow-lg flex items-center justify-center animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 16V7C20 5.89543 19.1046 5 18 5H6C4.89543 5 4 5.89543 4 7V16H20Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 19H22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <path d="M12 8V13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <path d="M9 11L12 13L15 11" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
          
          {/* Text Content */}
          <div className="md:w-2/3 max-w-2xl md:text-left text-center">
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
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in justify-center md:justify-start" style={{ animationDelay: "0.8s" }}>
              <Button size="lg" className="bg-portfolio-purple hover:bg-portfolio-darkpurple text-white">
                View My Work
              </Button>
              <a
                href="/kelvinwalanda_cv.pdf"
                download="Kelvin_Walanda_CV.pdf"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-portfolio-purple bg-transparent hover:bg-portfolio-purple/20 h-11 px-8 py-2 text-white"
              >
                <DownloadIcon className="mr-2 h-4 w-4" />
                Download CV
              </a>
              {/* <Link to="/dashboard">
                <Button variant="outline" size="lg" className="border-portfolio-purple text-white hover:bg-portfolio-purple/20">
                  Dashboard
                </Button>
              </Link> */}
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce hidden md:flex">
          <span className="text-sm text-gray-400 mb-2">Scroll Down</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
