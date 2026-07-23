import React from 'react';
import { 
  Database, LayoutTemplate, BrainCircuit, Bot, Network, Server, Shield, Terminal, Code2
} from 'lucide-react';
import { 
  FaNodeJs, FaReact, FaAws, FaDocker, FaHtml5, FaCss3Alt, FaDatabase
} from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: "Gen AI & LLMs",
      icon: <BrainCircuit className="text-amber-neon mb-6" size={36} />,
      skills: [
        { name: "OpenAI API", icon: <Bot size={14} /> },
        { name: "LangChain", icon: <Network size={14} /> },
        { name: "LangGraph", icon: <Network size={14} /> },
        { name: "AI Agents", icon: <Bot size={14} /> },
        { name: "RAG Systems", icon: <Database size={14} /> },
        { name: "Vector DBs", icon: <FaDatabase size={14} /> },
        { name: "Prompt Engineering", icon: <Terminal size={14} /> }
      ]
    },
    {
      title: "Backend & Systems",
      icon: <Database className="text-cosmic-blue mb-6" size={36} />,
      skills: [
        { name: "Node.js", icon: <FaNodeJs size={14} /> },
        { name: "TypeScript", icon: <Code2 size={14} /> },
        { name: "PostgreSQL", icon: <FaDatabase size={14} /> },
        { name: "MongoDB", icon: <FaDatabase size={14} /> },
        { name: "Redis", icon: <FaDatabase size={14} /> },
        { name: "AWS", icon: <FaAws size={14} /> },
        { name: "Docker", icon: <FaDocker size={14} /> },
        { name: "Microservices", icon: <Network size={14} /> },
        { name: "Kafka", icon: <Server size={14} /> },
        { name: "WebSockets", icon: <Network size={14} /> }
      ]
    },
    {
      title: "Frontend & Core",
      icon: <LayoutTemplate className="text-pure-white mb-6" size={36} />,
      skills: [
        { name: "React.js", icon: <FaReact size={14} /> },
        { name: "JavaScript (ES6+)", icon: <Code2 size={14} /> },
        { name: "Tailwind CSS", icon: <LayoutTemplate size={14} /> },
        { name: "Redux", icon: <Network size={14} /> },
        { name: "Material-UI", icon: <LayoutTemplate size={14} /> },
        { name: "HTML5", icon: <FaHtml5 size={14} /> },
        { name: "CSS3", icon: <FaCss3Alt size={14} /> },
        { name: "JWT/OAuth2", icon: <Shield size={14} /> }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative z-10 bg-space-800/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-pure-white uppercase tracking-tight">
            Technical <span className="text-muted-gray font-mono font-normal text-xl md:text-2xl ml-4">// Stack Matrix</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass p-8 md:p-10 rounded-2xl border border-white/5 hover:border-white/10 transition-colors duration-300 flex flex-col h-full group">
              {category.icon}
              <h3 className="text-2xl font-bold text-pure-white mb-8 tracking-wide group-hover:text-amber-neon transition-colors">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3 mt-auto">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="flex items-center gap-2 px-3 py-2 bg-space-900/50 border border-white/10 rounded-md text-xs font-mono text-muted-gray hover:text-pure-white hover:border-cosmic-blue/80 hover:glow-blue transition-all duration-300 cursor-default"
                  >
                    <span className="text-cosmic-blue">{skill.icon}</span>
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
