import React from 'react';

const Experience = () => {
  const milestones = [
    {
      num: "01",
      title: "DXC Technology",
      role: "Full Stack Developer",
      period: "Jul 2025 - Present",
      description: "Architecting high-performance transactional APIs for digital payment platforms and enterprise wallets.",
      highlights: [
        "Scaled systems to process millions of transactions with ultra-low latency.",
        "Optimized complex database schemas and implemented advanced caching strategies.",
        "Integrated mission-critical monitoring and alerting for near-perfect uptime."
      ],
      tech: ["Microservices", "REST APIs", "Node.js", "PostgreSQL"]
    },
    {
      num: "02",
      title: "Havicma Logistics",
      role: "Back End Developer",
      period: "Aug 2024 - Jan 2025",
      description: "Spearheaded the transition of the core logistics platform into a real-time, event-driven architecture.",
      highlights: [
        "Delivered sub-second GPS updates for 500+ concurrent drivers using WebSockets.",
        "Designed hot/cold data pipelines to drastically reduce peak-hour database load.",
        "Deployed highly scalable, serverless AWS infrastructure (Lambda, API Gateway)."
      ],
      tech: ["AWS", "Node.js", "Redis Pub/Sub", "WebSockets"]
    },
    {
      num: "03",
      title: "Saint Louis University",
      role: "Masters in Information Systems",
      period: "Aug 2023 - May 2025",
      description: "Deepened theoretical and practical expertise in enterprise architecture and scalable system design.",
      highlights: [
        "Specialized in advanced database management and distributed systems.",
        "Bridged academic research with practical, high-scale industry applications."
      ],
      tech: ["System Design", "Enterprise Architecture"]
    },
    {
      num: "04",
      title: "MOURI Tech",
      role: "Full Stack Developer",
      period: "Jan 2020 - Jul 2023",
      description: "Engineered secure, distributed microservices powering mission-critical fintech applications.",
      highlights: [
        "Built comprehensive RBAC and authentication systems ensuring strict compliance.",
        "Reduced query latency by 37% during high-concurrency peak financial settlements.",
        "Championed fault-tolerant architectures and idempotent APIs for absolute accuracy."
      ],
      tech: ["Node.js", "PostgreSQL", "React", "CI/CD"]
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-pure-white uppercase tracking-tight">
            Journey <span className="text-muted-gray font-mono font-normal text-xl md:text-2xl ml-4">// Timeline</span>
          </h2>
        </div>

        <div className="space-y-16 relative before:absolute before:inset-0 before:ml-6 md:before:ml-[4.5rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-amber-neon/50 before:via-cosmic-blue/50 before:to-transparent">
          {milestones.map((item, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-space-900 bg-space-800 text-amber-neon shadow-[0_0_15px_rgba(245,158,11,0.2)] group-hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] group-hover:text-cosmic-blue transition-all duration-300 absolute left-0 md:left-1/2 -translate-x-1/2 z-10">
                <div className="w-3 h-3 bg-current rounded-full" />
              </div>

              {/* Content card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-4rem)] ml-16 md:ml-0 glass p-8 rounded-2xl border border-white/5 group-hover:border-cosmic-blue/30 transition-all duration-300 relative overflow-hidden group-hover:shadow-[0_10px_30px_rgba(56,189,248,0.05)] hover:-translate-y-1">
                <div className="absolute -top-4 right-0 md:group-odd:-left-4 md:group-odd:right-auto text-7xl md:text-9xl font-black text-space-700/20 -z-10 group-hover:text-cosmic-blue/10 transition-colors duration-500 font-mono select-none pointer-events-none">
                  {item.num}
                </div>
                
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-cosmic-blue font-mono text-xs md:text-sm tracking-widest uppercase glow-blue-text">
                      {item.period}
                    </span>
                    <h3 className="text-2xl font-bold text-pure-white tracking-tight group-hover:text-amber-neon transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-muted-gray font-mono text-sm border-l-2 border-amber-neon/50 pl-3 mt-1">
                      {item.role}
                    </span>
                  </div>
                  
                  <p className="text-pure-white/90 leading-relaxed text-sm md:text-base font-medium">
                    {item.description}
                  </p>

                  <ul className="space-y-2 mt-2">
                    {item.highlights.map((highlight, i) => (
                      <li key={i} className="text-muted-gray text-sm flex items-start">
                        <span className="text-cosmic-blue mr-2 mt-1">▹</span>
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
                    {item.tech.map((tech, i) => (
                      <span key={i} className="text-xs font-mono text-muted-gray px-2 py-1 bg-space-900/50 rounded border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
