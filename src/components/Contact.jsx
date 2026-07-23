import React, { useState } from 'react';
import { Send, Mail, MapPin, TerminalSquare, Phone } from 'lucide-react';

const Contact = () => {
  const [buttonText, setButtonText] = useState('[SEND MESSAGE]');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setButtonText('[TRANSMITTING...]');
    
    const formData = new FormData(e.target);
    
    // IMPORTANT: Get your free access key at https://web3forms.com/ and paste it below
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setButtonText('[TRANSMISSION SUCCESSFUL]');
        setIsSuccess(true);
        e.target.reset();
        setTimeout(() => {
          setButtonText('[SEND MESSAGE]');
          setIsSuccess(false);
        }, 5000);
      } else {
        setButtonText('[TRANSMISSION FAILED]');
        setTimeout(() => setButtonText('[SEND MESSAGE]'), 3000);
      }
    } catch (error) {
      setButtonText('[SYSTEM ERROR]');
      setTimeout(() => setButtonText('[SEND MESSAGE]'), 3000);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-white/5 bg-space-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.03),transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 relative">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-pure-white uppercase tracking-tight">
            Initiate <span className="text-muted-gray font-mono font-normal text-xl md:text-2xl ml-4">// Protocol</span>
          </h2>
          <p className="mt-4 text-muted-gray max-w-2xl mx-auto">
            Ready to deploy the next big thing? Open a secure channel and let's discuss your system requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Info */}
          <div className="space-y-10">
            <div className="glass p-8 rounded-2xl border border-white/5 flex flex-col gap-8 relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-neon/10 rounded-full blur-[50px] pointer-events-none" />
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-space-900 rounded-lg border border-white/5 text-amber-neon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-pure-white font-bold mb-1 text-lg">Direct Ping</h4>
                  <a href="mailto:monishreddy15124@gmail.com" className="text-muted-gray hover:text-cosmic-blue transition-colors font-mono text-sm">
                    monishreddy15124@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-space-900 rounded-lg border border-white/5 text-amber-neon">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-pure-white font-bold mb-1 text-lg">Comms Link</h4>
                  <a href="tel:+16363417711" className="text-muted-gray hover:text-cosmic-blue transition-colors font-mono text-sm">
                    +1 (636) 341-7711
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-space-900 rounded-lg border border-white/5 text-cosmic-blue">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-pure-white font-bold mb-1 text-lg">Server Location</h4>
                  <p className="text-muted-gray font-mono text-sm">
                    Based in the USA
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-space-900 rounded-lg border border-white/5 text-pure-white">
                  <TerminalSquare size={24} />
                </div>
                <div>
                  <h4 className="text-pure-white font-bold mb-1 text-lg">Social Networks</h4>
                  <div className="flex gap-4 mt-2">
                    <a href="https://github.com/MonishReddyDev" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-muted-gray hover:text-pure-white transition-colors font-mono text-sm uppercase">GitHub</a>
                    <a href="https://www.linkedin.com/in/b-monishreddy/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-muted-gray hover:text-pure-white transition-colors font-mono text-sm uppercase">LinkedIn</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6 glass p-8 md:p-10 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cosmic-blue/10 rounded-full blur-[50px] pointer-events-none" />
            
            <div className="space-y-2 relative">
              <label htmlFor="name" className="text-xs font-mono text-muted-gray uppercase tracking-widest pl-1">
                Name_
              </label>
              <input 
                type="text" 
                id="name" 
                name="name"
                required
                className="w-full bg-space-900/50 border border-white/10 rounded-none px-4 py-3 text-pure-white font-mono focus:outline-none focus:border-amber-neon focus:ring-1 focus:ring-amber-neon transition-all duration-300 placeholder:text-space-700"
                placeholder="ENTER DESIGNATION"
              />
            </div>
            
            <div className="space-y-2 relative">
              <label htmlFor="email" className="text-xs font-mono text-muted-gray uppercase tracking-widest pl-1">
                Comms_Link_
              </label>
              <input 
                type="email" 
                id="email" 
                name="email"
                required
                className="w-full bg-space-900/50 border border-white/10 rounded-none px-4 py-3 text-pure-white font-mono focus:outline-none focus:border-amber-neon focus:ring-1 focus:ring-amber-neon transition-all duration-300 placeholder:text-space-700"
                placeholder="ENTER EMAIL ADDRESS"
              />
            </div>

            <div className="space-y-2 relative">
              <label htmlFor="message" className="text-xs font-mono text-muted-gray uppercase tracking-widest pl-1">
                Payload_
              </label>
              <textarea 
                id="message" 
                name="message"
                required
                rows="5"
                className="w-full bg-space-900/50 border border-white/10 rounded-none px-4 py-3 text-pure-white font-mono focus:outline-none focus:border-cosmic-blue focus:ring-1 focus:ring-cosmic-blue transition-all duration-300 placeholder:text-space-700 resize-none"
                placeholder="TRANSMIT YOUR MESSAGE..."
              ></textarea>
            </div>

            <button 
              type="submit"
              className={`w-full group flex items-center justify-center gap-2 px-8 py-4 font-mono font-bold uppercase tracking-widest transition-all duration-300 relative ${isSuccess ? 'bg-amber-neon text-space-900 hover:glow-amber' : 'bg-pure-white text-space-900 hover:bg-cosmic-blue hover:glow-blue'}`}
            >
              <span>{buttonText}</span>
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
