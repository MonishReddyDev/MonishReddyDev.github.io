
const ImpactMetrics = () => {
  const metrics = [
    { value: "99.99%", label: "Uptime Achieved" },
    { value: "<200ms", label: "API Latency" },
    { value: "35%", label: "Performance Increase" },
    { value: "60%", label: "MTTD Reduction" }
  ];

  return (
    <section className="py-16 relative z-10 border-y border-white/5 bg-space-800/30 backdrop-blur-sm my-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 gap-y-12">
          {metrics.map((metric, index) => (
            <div key={index} className="flex flex-col items-center justify-center px-4 text-center group">
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-pure-white tracking-tighter mb-3 group-hover:text-amber-neon transition-colors duration-300 group-hover:glow-amber-text">
                {metric.value}
              </h3>
              <p className="text-xs md:text-sm text-muted-gray font-mono uppercase tracking-widest group-hover:text-pure-white transition-colors">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
