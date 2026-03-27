import React from 'react';
import { BookmarkIcon, Map as MapIcon, Trash2, Clock, Route as RouteIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SavedRoutes = ({ onPreviewRoute }) => {
  const { savedRoutes, deleteRoute } = useAuth();

  return (
    <div className="flex flex-col h-full overflow-y-auto w-full">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <BookmarkIcon size={24} className="text-accent-primary" />
        Saved Routes
      </h2>

      {savedRoutes.length === 0 ? (
        <div className="glass-panel p-8 text-center flex flex-col items-center justify-center mt-4">
          <div className="w-16 h-16 rounded-full bg-bg-solid flex items-center justify-center mb-4 text-slate-500">
            <RouteIcon size={32} />
          </div>
          <h3 className="font-bold text-lg mb-2">No routes saved yet</h3>
          <p className="text-sm text-slate-400">
            Calculate a route in the planner and click the "Save" button to keep it here for quick access.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {savedRoutes.map((route) => (
            <div key={route.id} className="glass-panel p-5 group transition-all hover:border-accent-primary/50">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg text-white group-hover:text-accent-primary transition-colors">
                  {route.name}
                </h3>
                <button
                  onClick={() => deleteRoute(route.id)}
                  className="text-slate-500 hover:text-accent-danger transition-colors cursor-pointer p-1 bg-transparent border-none appearance-none"
                  title="Delete route"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs font-medium text-slate-400 mb-4 bg-bg-solid px-3 py-2 rounded-lg w-fit border border-border-light">
                <div className="flex items-center gap-1">
                  <RouteIcon size={14} className="text-accent-primary" />
                  {route.data.distance}
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={14} className="text-accent-warning" />
                  {route.data.duration}
                </div>
              </div>

              <button
                onClick={() => onPreviewRoute(route.data)}
                className="w-full py-2 bg-bg-solid border border-border-light rounded-lg text-sm font-semibold hover:bg-accent-primary hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2 border-none appearance-none"
              >
                <MapIcon size={16} /> Load to Map
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedRoutes;
