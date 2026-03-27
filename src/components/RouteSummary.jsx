import React, { useState } from 'react';
import { Route, Clock, Fuel, Bookmark, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RouteSummary = ({ results }) => {
  const { saveRoute } = useAuth();
  const [isSaved, setIsSaved] = useState(false);

  React.useEffect(() => {
    // Reset save state when results change
    setIsSaved(false);
  }, [results]);

  if (!results) return null;

  const handleSave = () => {
    // Ensure we don't crash if display_name is missing
    const getShortName = (stop) => stop?.display_name ? stop.display_name.split(',')[0] : 'Unknown';
    const routeName = `${getShortName(results.optimizedStops[0])} to ${getShortName(results.optimizedStops[results.optimizedStops.length - 1])}`;
    saveRoute(routeName, results);
    setIsSaved(true);
  };

  return (
    <div className="glass-panel p-4 animate-[fadeIn_0.3s_ease-out_forwards]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Optimized Route Summary</h3>
        <button 
          onClick={handleSave}
          disabled={isSaved}
          className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors border-none appearance-none cursor-pointer ${
            isSaved 
              ? 'text-accent-primary bg-accent-primary/10' 
              : 'text-slate-300 hover:text-white hover:bg-bg-solid bg-transparent'
          }`}
        >
          {isSaved ? <Check size={14} /> : <Bookmark size={14} />} 
          {isSaved ? 'Saved' : 'Save'}
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-bg-solid p-3 rounded-lg border border-border-light flex flex-col items-center justify-center text-center">
          <Route className="text-accent-primary mb-2" size={20} />
          <span className="text-xs text-slate-400 mb-1">Distance</span>
          <span className="font-bold text-white max-w-full overflow-hidden text-ellipsis whitespace-nowrap">{results.distance}</span>
        </div>
        
        <div className="bg-bg-solid p-3 rounded-lg border border-border-light flex flex-col items-center justify-center text-center">
          <Clock className="text-accent-warning mb-2" size={20} />
          <span className="text-xs text-slate-400 mb-1">Est. Time</span>
          <span className="font-bold text-white max-w-full overflow-hidden text-ellipsis whitespace-nowrap">{results.duration}</span>
        </div>
        
        <div className="bg-bg-solid p-3 rounded-lg border border-border-light flex flex-col items-center justify-center text-center">
          <Fuel className="text-accent-danger mb-2" size={20} />
          <span className="text-xs text-slate-400 mb-1">Fuel Est.</span>
          <span className="font-bold text-white max-w-full overflow-hidden text-ellipsis whitespace-nowrap">{results.fuel}</span>
        </div>
      </div>
    </div>
  );
};

export default RouteSummary;
