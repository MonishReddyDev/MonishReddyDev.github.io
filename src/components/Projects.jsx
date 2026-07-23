import React from 'react';
import { ExternalLink, FolderGit2, Users, Database, Sparkles, TerminalSquare } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "VaultPay: FinTech Microservices",
      category: "Backend Architecture",
      description: "Highly scalable, event-driven digital wallet using Choreography Saga Pattern for distributed transactions. Engineered high-performance APIs processing millions of transactions.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800",
      tech: ["Microservices", "Saga Pattern", "Node.js", "Fastify", "PostgreSQL"],
      github: "https://github.com/MonishReddyDev/vaultpay-microservices",
      features: ["Atomic Transactions", "P2P Transfers", "<200ms Latency"],
    },
    {
      title: "Cloud Job Lens Analytics",
      category: "Data Analytics",
      description: "A comprehensive analytics platform delivering real-time insights on cloud job market trends. Features automated ETL workflows and advanced visualizations, improving data accuracy by 95%.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800",
      tech: ["JavaScript", "Flask", "MongoDB", "Redis", "Plotly", "AWS"],
      github: "https://github.com/MonishReddyDev/employee_portal_team4",
      features: ["REST APIs", "Real-time Insights", "Automated ETL Workflows"],
      teamProject: true,
    },
    {
      title: "E-Commerce Backend System",
      category: "Full Stack Development",
      description: "A robust full-stack e-commerce application built with React frontend and Node.js backend. Handles seamless user authentication, catalog management, and payment processing.",
      image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=800",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe"],
      github: "https://github.com/MonishReddyDev/E-commerce-api",
      features: ["User Authentication", "Product Catalog", "Payment Integration"],
    },
    {
      title: "Delivery Management System",
      category: "System Architecture",
      description: "A full-stack delivery management system with React dashboard and Node.js backend. Features real-time delivery tracking, assignment management, and operational analytics.",
      image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800",
      tech: ["React.js", "Node.js", "MongoDB", "JWT", "Socket.io"],
      github: "https://github.com/MonishReddyDev/DMS",
      features: ["Delivery Tracking", "Assignment Management", "Real-time Updates"],
    },
    {
      title: "Food Delivery App",
      category: "Frontend Development",
      description: "A modern food delivery application frontend built with React.js featuring responsive design, interactive UI components, and seamless user experience.",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
      tech: ["React.js", "CSS3", "JavaScript", "Responsive Design"],
      github: "https://github.com/MonishReddyDev/FoodDelivery-app-Frontend",
      live: "https://food-delivery-app-frontend-gules.vercel.app/",
      features: ["Menu Management", "Shopping Cart", "Order Tracking"],
    }
  ];

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-pure-white uppercase tracking-tight">
              Featured <span className="text-muted-gray font-mono font-normal text-xl md:text-2xl ml-4">// Protocols</span>
            </h2>
          </div>
          <a href="https://github.com/MonishReddyDev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-cosmic-blue font-mono hover:text-pure-white transition-colors group">
            <span>View All Repositories</span>
            <FolderGit2 size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="glass rounded-2xl border border-white/5 hover:border-cosmic-blue/30 transition-all duration-500 overflow-hidden group flex flex-col hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(56,189,248,0.1)]">
              
              {/* Project Image Area */}
              <div className="relative h-60 overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-space-900/40 mix-blend-overlay z-10"></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space-900 via-space-900/40 to-transparent z-10"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-space-900/80 border border-white/10 rounded-sm text-xs font-mono text-amber-neon uppercase tracking-widest backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Team Badge */}
                {project.teamProject && (
                  <div className="absolute top-4 right-4 z-20">
                    <div className="flex items-center bg-cosmic-blue/20 border border-cosmic-blue/30 px-2 py-1 rounded-sm backdrop-blur-md">
                      <Users size={14} className="text-cosmic-blue mr-1" />
                      <span className="text-xs font-mono text-pure-white">Team</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-8 flex flex-col flex-grow relative">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-pure-white group-hover:text-amber-neon transition-colors">
                    {project.title}
                  </h3>
                </div>

                <p className="text-muted-gray leading-relaxed mb-6 text-sm">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-pure-white mb-3 flex items-center uppercase tracking-widest">
                    <TerminalSquare size={14} className="mr-2 text-cosmic-blue" />
                    Key Modules
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-center text-xs text-muted-gray">
                        <span className="w-1.5 h-1.5 bg-cosmic-blue rounded-full mr-2 glow-blue"></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-mono text-muted-gray px-2 py-1 bg-space-900/50 rounded border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/5 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-mono text-pure-white hover:text-cosmic-blue transition-colors bg-space-900 px-4 py-2 rounded-sm border border-white/10 hover:border-cosmic-blue/50"
                  >
                    <FaGithub size={16} />
                    <span>Source Code</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-mono text-pure-white hover:text-amber-neon transition-colors bg-space-900 px-4 py-2 rounded-sm border border-white/10 hover:border-amber-neon/50"
                    >
                      <ExternalLink size={16} />
                      <span>Live App</span>
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
