import React, { useState, useEffect } from 'react';
import { FaGithub } from 'react-icons/fa';
import portrait from '../assets/profile.jpg';

const Hero = () => {
  const titles = ["Full Stack Developer", "Generative AI Aspirant", "Node.js & React.js", "Distributed Systems"];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12">
      {/* Subtle ambient backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber-neon/5 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-cosmic-blue/5 rounded-full blur-[150px] -z-10 mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Side: Typography & Info */}
        <div className="flex flex-col gap-6 text-center lg:text-left lg:col-span-7">
          <div className="space-y-4">
            <span className="inline-block text-amber-neon font-mono text-sm uppercase tracking-[0.3em] opacity-90">
              Welcome to my digital space
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-pure-white leading-[1.05]">
              Monish <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pure-white via-cosmic-blue to-amber-neon">Reddy.</span>
            </h1>
          </div>
          
          <div className="h-12 flex items-center justify-center lg:justify-start mt-2">
            <p className="text-xl md:text-2xl text-muted-gray font-light tracking-wide transition-opacity duration-500">
              <span className="text-cosmic-blue mr-3">—</span>
              {titles[titleIndex]}
            </p>
          </div>

          <p className="text-lg text-muted-gray/90 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light mt-2">
            Over 4 years of experience architecting scalable digital solutions. From engineering high-performance fintech transactions to deploying real-time logistics systems. Currently exploring the frontiers of Generative AI.
          </p>

          <div className="flex items-center justify-center lg:justify-start mt-8">
            <a 
              href="https://github.com/MonishReddyDev"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-pure-white overflow-hidden transition-all duration-500 hover:border-cosmic-blue/50 hover:bg-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cosmic-blue/20 to-amber-neon/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <FaGithub size={20} className="relative z-10" />
              <span className="relative z-10 font-medium tracking-wide">View GitHub Profile</span>
            </a>
          </div>
        </div>

        {/* Right Side: Professional Portrait Frame */}
        <div className="relative flex justify-center lg:justify-end items-center h-full mt-12 lg:mt-0 lg:col-span-5">
          <div className="relative w-64 h-64 md:w-80 md:h-80 group">
            
            {/* Ambient soft glow */}
            <div className="absolute inset-0 bg-cosmic-blue/20 rounded-full blur-[60px] opacity-40 group-hover:opacity-70 transition-opacity duration-700 -z-10" />
            
            {/* Clean Circular Portrait Container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-space-900 shadow-[0_0_0_2px_rgba(56,189,248,0.3)] z-10 transition-transform duration-700 group-hover:-translate-y-2 group-hover:shadow-[0_0_0_4px_rgba(56,189,248,0.6)]">
              <img 
                src={portrait} 
                alt="Monish Reddy Avatar" 
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
              />
            </div>
            
            {/* Floating Experience Card */}
            <div className="absolute -bottom-4 -left-4 glass p-4 rounded-xl border border-white/5 z-20 flex items-center justify-center shadow-2xl transition-transform duration-500 hover:-translate-y-2 backdrop-blur-xl">
              <div className="text-center px-4 py-2">
                <span className="block text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-neon to-cosmic-blue">4+</span>
                <span className="block text-xs font-mono text-muted-gray uppercase tracking-wider mt-1">Years Exp</span>
              </div>
            </div>
            
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
