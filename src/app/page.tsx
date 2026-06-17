import Link from "next/link";
import { Shield, Lock, Terminal } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-5rem)]">
      {/* Hero Section */}
      <section className="relative flex-grow flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Registrations Open
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            HEXACORE
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-300 font-medium max-w-2xl mx-auto">
            A beginner-friendly cybersecurity learning initiative by <span className="text-cyan-400">CYSCOM VIT Chennai</span>.
          </h2>
          
          <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Start your cybersecurity journey through guided learning, practical challenges, and a community of learners.
          </p>
          
          <div className="pt-8">
            <Link href="/register" className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2 group">
              Register Now
              <Terminal className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/50 border-t border-cyan-500/10 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What is HEXACORE?</h2>
            <div className="w-24 h-1 bg-cyan-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="glass p-8 md:p-12 rounded-2xl glass-hover">
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              HEXACORE is designed to help beginners explore cybersecurity through structured learning, practical exercises, and a collaborative community. Whether you are completely new to cybersecurity or already curious about ethical hacking and digital security, HEXACORE provides a guided pathway to learn and grow.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400 shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Guided Learning</h3>
                  <p className="text-gray-400">Structured modules covering the fundamentals of digital security and ethical hacking.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400 shrink-0">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Practical Challenges</h3>
                  <p className="text-gray-400">Hands-on exercises and CTFs to apply your knowledge in real-world scenarios.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 border-t border-cyan-500/20 text-center text-gray-500 bg-slate-950">
        <p>© {new Date().getFullYear()} CYSCOM VIT Chennai. All rights reserved.</p>
      </footer>
    </div>
  );
}
