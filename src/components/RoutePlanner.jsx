import React, { useState } from 'react';
import { MapPin, Plus, Trash2, Navigation2 } from 'lucide-react';
import { calculateOptimizedRoute } from '../services/api';
import { useAuth } from '../context/AuthContext';

const RoutePlanner = ({ onOptimize }) => {
  const { user } = useAuth();
  const [start, setStart] = useState('');
  const [drops, setDrops] = useState(['', '']);
  const [isOptimizing, setIsOptimizing] = useState(false);

  const handleAddDrop = () => setDrops([...drops, '']);
  
  const handleRemoveDrop = (index) => {
    const newDrops = drops.filter((_, i) => i !== index);
    setDrops(newDrops);
  };

  const handleDropChange = (index, value) => {
    const newDrops = [...drops];
    newDrops[index] = value;
    setDrops(newDrops);
  };

  const handleOptimizeSubmit = async (e) => {
    e.preventDefault();
    setIsOptimizing(true);
    try {
      const validStops = [start, ...drops].filter(s => s.trim() !== '');
      if (validStops.length < 2) {
        alert("Please enter at least a start location and one drop-off.");
        setIsOptimizing(false);
        return;
      }
      const result = await calculateOptimizedRoute(validStops, user?.fuelConsumption);
      onOptimize(result);
    } catch (error) {
      console.error(error);
      alert(error.message || "An error occurred while calculating the route.");
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="glass-panel p-6 flex flex-col h-full overflow-y-auto w-full">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Navigation2 size={24} className="text-accent-primary" />
        Eco-Route
      </h2>

      <form onSubmit={handleOptimizeSubmit}>
        {/* Start Location */}
        <div className="flex flex-col gap-2 mb-6">
          <label className="text-sm font-medium text-slate-400">Start Location</label>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-accent-primary flex items-center justify-center">
              <MapPin size={18} />
            </span>
            <input 
              type="text" 
              className="w-full bg-bg-solid border border-border-light rounded-lg py-3 pl-10 pr-4 text-white transition-all focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none"
              placeholder="e.g. Ikeja, Lagos"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Drop-offs */}
        <div className="flex flex-col gap-2 mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-400">Drop-off Points</label>
            <span className="text-xs bg-bg-solid px-2 py-1 rounded text-accent-warning">
              {drops.length} stops
            </span>
          </div>
          
          <div className="space-y-3">
            {drops.map((drop, idx) => (
               <div key={idx} className="flex items-center gap-2">
                <div className="relative flex-grow flex items-center">
                  <div className="absolute left-3 w-5 h-5 rounded-full bg-border-light text-slate-400 text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </div>
                  <input 
                    type="text" 
                    className="w-full bg-bg-solid border border-border-light rounded-lg py-3 pl-10 pr-4 text-white transition-all focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none"
                    placeholder="Enter drop-off address"
                    value={drop}
                    onChange={(e) => handleDropChange(idx, e.target.value)}
                    required
                  />
                </div>
                {drops.length > 1 && (
                  <button 
                    type="button" 
                    onClick={() => handleRemoveDrop(idx)}
                    className="p-2 text-slate-400 rounded-lg cursor-pointer transition-all hover:text-accent-danger hover:bg-bg-solid flex items-center justify-center"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
               </div>
            ))}
          </div>

          <button 
            type="button" 
            onClick={handleAddDrop} 
            className="mt-2 text-sm font-medium text-accent-primary flex items-center gap-1 cursor-pointer transition-colors hover:text-accent-hover w-fit bg-transparent border-none appearance-none"
          >
            <Plus size={16} /> Add Another Stop
          </button>
        </div>

        <button 
          type="submit" 
          disabled={isOptimizing}
          className="mt-4 w-full bg-accent-primary text-white font-bold py-3 px-4 rounded-lg shadow-glow flex items-center justify-center gap-2 cursor-pointer transition-all hover:-translate-y-px hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed border-none appearance-none"
        >
          {isOptimizing ? 'Calculating Route...' : 'Optimize Fuel Efficiency'}
        </button>
      </form>
    </div>
  );
};

export default RoutePlanner;
