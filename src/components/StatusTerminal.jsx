import { Terminal as TerminalIcon } from 'lucide-react';

const StatusTerminal = () => {
  return (
    <section className="py-12 relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
      <div className="max-w-4xl mx-auto glass rounded-xl border border-space-700 overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="bg-[#0b0f19] px-4 py-3 flex items-center gap-2 border-b border-white/5">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          </div>
          <div className="mx-auto flex items-center gap-2 text-muted-gray text-xs font-mono">
            <TerminalIcon size={14} />
            <span>sys_status.sh - bash</span>
          </div>
        </div>
        
        {/* Terminal Body */}
        <div className="p-6 md:p-8 font-mono text-sm md:text-base space-y-6 text-pure-white bg-[#0f172a]/80">
          <div className="space-y-2">
            <div className="flex gap-4">
              <span className="text-cosmic-blue font-bold">~/$</span>
              <span className="text-amber-neon">whoami</span>
            </div>
            <div className="pl-8 text-muted-gray">
              Monish Reddy
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex gap-4">
              <span className="text-cosmic-blue font-bold">~/$</span>
              <span className="text-amber-neon">cat focus.txt</span>
            </div>
            <div className="pl-8 text-muted-gray">
              AI Pipelines, Backend Architecture, Scalable Systems
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex gap-4">
              <span className="text-cosmic-blue font-bold">~/$</span>
              <span className="text-amber-neon">./get_status.sh</span>
            </div>
            <div className="pl-8 text-green-400">
              [OK] All systems functional. Ready to deploy next-gen applications.
              <span className="inline-block w-2.5 h-5 bg-pure-white ml-2 animate-pulse align-middle"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatusTerminal;
