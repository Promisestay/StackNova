import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation2, Map, Zap } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-bg-dark text-white overflow-y-auto">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Navigation2 size={28} className="text-accent-primary" />
          <span className="text-2xl font-bold tracking-tight">Eco-Route</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/login')}
            className="px-6 py-2.5 bg-transparent text-slate-300 rounded-full text-sm font-semibold hover:text-white transition-colors cursor-pointer"
          >
            Log In
          </button>
          <button 
            onClick={() => navigate('/signup')}
            className="px-6 py-2.5 bg-bg-panel border border-border-light rounded-full text-sm font-semibold hover:bg-bg-solid transition-colors cursor-pointer flex items-center gap-2"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-primary/10 border border-accent-primary/20 text-accent-primary w-fit text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-primary"></span>
            </span>
            Optimized Open-Source Routing
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
            Routing that saves <span className="text-accent-primary">Fuel</span> & <span className="text-accent-primary">Time</span>
          </h1>
          
          <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
            The intelligent logistics platform built for businesses. Optimize multi-stop routes instantly using real-world map data from OpenStreetMap.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <button 
              onClick={() => navigate('/signup')}
              className="px-8 py-4 bg-accent-primary text-white rounded-xl font-bold text-lg shadow-glow hover:-translate-y-1 hover:bg-accent-hover transition-all flex items-center gap-2 cursor-pointer"
            >
              Start Routing Free
              <Navigation2 size={20} />
            </button>
          </div>
        </div>

        {/* Feature Grid / Abstract Graphic */}
        <div className="relative h-full min-h-[500px] w-full hidden lg:block perspective-1000">
          <div className="absolute inset-0 bg-map-pattern opacity-30 rounded-3xl" style={{ backgroundSize: '24px 24px' }}></div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-panel p-8 w-80 rotate-[-5deg] animate-[float_6s_ease-in-out_infinite] z-10">
            <div className="w-12 h-12 bg-accent-primary/20 rounded-xl flex items-center justify-center mb-6">
              <Map className="text-accent-primary" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Smart Sequencing</h3>
            <p className="text-sm text-slate-400">Reorders your drop-offs using real OpenStreetMap topology constraints.</p>
          </div>
          
          <div className="absolute bottom-1/4 right-0 glass-panel p-6 w-64 rotate-[3deg] animate-[float_6s_ease-in-out_infinite_1s] z-20">
            <div className="w-10 h-10 bg-accent-warning/20 rounded-xl flex items-center justify-center mb-4">
              <Zap className="text-accent-warning" size={20} />
            </div>
            <h3 className="font-bold mb-1">Fast Estimates</h3>
            <p className="text-xs text-slate-400">Powered by OSRM API.</p>
          </div>
        </div>
      </main>

      {/* Global CSS for floating animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0% { transform: translateY(0px) rotate(var(--tw-rotate, 0deg)); }
          50% { transform: translateY(-15px) rotate(var(--tw-rotate, 0deg)); }
          100% { transform: translateY(0px) rotate(var(--tw-rotate, 0deg)); }
        }
      `}} />
    </div>
  );
};

export default Landing;
