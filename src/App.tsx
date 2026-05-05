/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Trophy, 
  ShieldCheck, 
  Zap, 
  MessageSquare, 
  Twitch, 
  Youtube, 
  Instagram, 
  ChevronRight,
  Target,
  Gamepad2,
  Sword
} from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Features', href: '#features' },
  { name: 'Team', href: '#team' },
];

const features = [
  {
    title: 'Daily Scrims',
    description: 'High-tier competitive scrims organized daily to sharpen your team skills.',
    icon: Target,
  },
  {
    title: 'Big Prize Pool',
    description: 'Participate in mega tournaments with massive rewards for the champions.',
    icon: Trophy,
  },
  {
    title: 'Fair Gameplay',
    description: 'Strict anti-cheat protocols and fair moderation for a clean gaming experience.',
    icon: ShieldCheck,
  },
  {
    title: 'Active Community',
    description: 'Join thousands of like-minded Free Fire enthusiasts and find your squad.',
    icon: Users,
  },
];

const team = [
  { name: 'Alpha Ravi', role: 'Owner', icon: Sword },
  { name: 'Alpha Aman', role: 'Manager', icon: Target },
  { name: 'Ankit Thakur', role: 'Head Admin / DC Manager', icon: ShieldCheck },
  { name: 'Rito', role: 'Production Head', icon: Gamepad2 },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center neon-blue group-hover:scale-110 transition-transform cursor-pointer">
              <Sword className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-extrabold tracking-tighter text-white uppercase italic">
              Alpha <span className="text-cyan-400">Core</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <a 
            href="https://discord.gg/fgFspsydSf" 
            className="px-6 py-2 bg-transparent border-2 border-cyan-500 text-cyan-400 text-xs font-black uppercase tracking-widest rounded-full hover:bg-cyan-500 hover:text-white transition-all duration-300 neon-blue"
          >
            Join Discord
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-ping" />
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Community Discord Live</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none mb-6">
              Alpha <span className="text-cyan-400 neon-text-blue">Core</span><br />
              eSports
            </h1>
            
            <p className="text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">
              Step into the world of elite Free Fire competition. 
              Join our community for daily <span className="text-white font-bold underline decoration-cyan-500">Scrims</span>, 
              Mega <span className="text-white font-bold underline decoration-cyan-500">Tournaments</span>, and non-stop action.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://discord.gg/fgFspsydSf" 
                className="group relative px-10 py-5 bg-cyan-500 text-slate-950 font-black uppercase tracking-tighter rounded-xl overflow-hidden neon-blue"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center justify-center">
                  Join Discord Now <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a 
                href="#about" 
                className="px-10 py-5 bg-slate-900 border border-slate-800 text-white font-bold uppercase tracking-tighter rounded-xl hover:border-cyan-500/50 hover:bg-slate-800 transition-all"
              >
                Learn More
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 w-full aspect-square bg-slate-900 rounded-3xl border-4 border-slate-800 overflow-hidden neon-blue group cursor-crosshair">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1470&auto=format&fit=crop" 
                alt="Gaming" 
                className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <Gamepad2 className="text-cyan-400 w-12 h-12 mb-4" />
                <div className="text-3xl font-black italic uppercase tracking-tighter text-white">Dominating<br />The Scene</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="h-48 rounded-2xl overflow-hidden"><img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400" className="w-full h-full object-cover" /></div>
                <div className="h-64 rounded-2xl overflow-hidden bg-cyan-500 p-8 flex flex-col justify-end">
                   <Zap className="text-slate-950 w-10 h-10 mb-4" />
                   <div className="text-2xl font-black text-slate-950 leading-none uppercase italic">Fastest<br />Response</div>
                </div>
              </div>
              <div className="space-y-4">
              <div className="h-64 rounded-2xl overflow-hidden bg-white p-8 flex flex-col justify-between">
                   <div className="text-slate-950 italic font-black text-4xl leading-none uppercase">Trusted<br />Comms</div>
                   <MessageSquare className="text-cyan-500 w-10 h-10 self-end" />
                </div>
                <div className="h-48 rounded-2xl overflow-hidden"><img src="https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400" className="w-full h-full object-cover" /></div>
              </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4 italic">// About Us</h2>
            <h3 className="text-5xl font-black uppercase italic tracking-tighter mb-8 leading-none">
              A Trusted <span className="text-cyan-400 underline decoration-2 underline-offset-8">eSports</span> Community
            </h3>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Alpha Core eSports isn't just a Discord server; it's the ultimate battleground for Free Fire warriors. 
              We've built a reputation for high-quality organization, elite gameplay, and a vibe that keeps you coming back.
            </p>
            <ul className="space-y-4 mb-10 text-white font-medium">
              <li className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center"><ChevronRight className="w-4 h-4 text-cyan-400" /></div>
                <span>Competitive daily scrims for all tiers</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center"><ChevronRight className="w-4 h-4 text-cyan-400" /></div>
                <span>Professional tournament management</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center"><ChevronRight className="w-4 h-4 text-cyan-400" /></div>
                <span>Live streaming & production on high stakes</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4 italic">// Why Join Us</h2>
            <h3 className="text-5xl font-black uppercase italic tracking-tighter">Elite Features</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="gaming-card p-10 rounded-2xl group flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition-colors duration-300">
                  <feature.icon className="w-8 h-8 text-cyan-400 group-hover:text-slate-950 transition-colors" />
                </div>
                <h4 className="text-xl font-black uppercase italic tracking-tighter mb-4 text-white">{feature.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4 italic">// Our Leaders</h2>
            <h3 className="text-5xl font-black uppercase italic tracking-tighter">Management Team</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ scale: 1.05 }}
                className="group relative p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col items-center text-center hover:border-cyan-500 transition-all duration-300 neon-blue overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-cyan-500/20 transition-all" />
                
                <div className="w-20 h-20 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-6 group-hover:border-cyan-500/50 transition-all">
                  <member.icon className="w-10 h-10 text-cyan-400 group-hover:scale-110 transition-transform" />
                </div>

                <div className="relative z-10">
                  <div className="text-2xl font-black italic text-white uppercase tracking-tighter leading-none mb-2 group-hover:text-cyan-400 transition-colors">
                    {member.name}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-500/80">
                    {member.role}
                  </div>
                </div>

                <div className="mt-6 flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500/20 cursor-pointer">
                    <MessageSquare className="w-4 h-4 text-cyan-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-cyan-500/5 backdrop-blur-[100px]" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 md:p-20 rounded-3xl bg-slate-900 border-2 border-cyan-500/30 neon-blue relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-10 opacity-10">
               <Sword className="w-40 h-40" />
             </div>
             
             <h3 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-6">
               Ready to <span className="text-cyan-400">Dominate?</span>
             </h3>
             <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
               Don't be a spectator. Join the Alpha Core community today and start your journey to becoming a gaming legend.
             </p>
             <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <a 
                  href="https://discord.gg/fgFspsydSf" 
                  className="w-full sm:w-auto px-12 py-6 bg-cyan-500 text-slate-950 text-xl font-black uppercase tracking-tighter rounded-2xl neon-blue hover:scale-105 transition-transform"
                >
                  Join Our Discord
                </a>
                <div className="flex items-center space-x-6 text-slate-400">
                  <a href="https://www.instagram.com/alpha_ffevents?igsh=MWR5d2liNWhsamIxMw==" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors"><Instagram /></a>
                  <a href="https://youtube.com/@alphacorexesp?si=hMt43Qzx_YWLFEGz" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors"><Youtube /></a>
                  <a href="#" className="hover:text-cyan-400 transition-colors"><Twitch /></a>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm font-bold uppercase tracking-widest gap-8">
          <div>© 2026 Alpha Core eSports. All battles reserved.</div>
          <div className="flex items-center space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="italic">Built for champions by <span className="text-cyan-500">Alpha production</span></div>
        </div>
      </footer>
    </div>
  );
}

