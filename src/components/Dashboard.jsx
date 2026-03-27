import React, { useState } from 'react';
import RoutePlanner from './RoutePlanner';
import MapArea from './MapArea';
import RouteSummary from './RouteSummary';
import Sidebar from './Sidebar';
import SavedRoutes from './SavedRoutes';
import Profile from './Profile';

function Dashboard() {
  const [routeResults, setRouteResults] = useState(null);
  const [activeTab, setActiveTab] = useState('planner'); // 'planner', 'saved', 'profile'

  const handleOptimizationComplete = (results) => {
    setRouteResults(results);
    setActiveTab('planner');
  };

  const handlePreviewRoute = (routeData) => {
    setRouteResults(routeData);
    setActiveTab('planner'); // Switch to planner view to see the summary/map
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-dark text-slate-50">
      {/* App Shell Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Left Panel Content based on Tab */}
      <div className="w-[450px] min-w-[450px] h-full p-6 flex flex-col gap-4 z-10 relative bg-bg-dark border-r border-[#1e293b] overflow-y-auto">
        {activeTab === 'planner' && (
          <>
            <RoutePlanner onOptimize={handleOptimizationComplete} />
            {routeResults && (
               <RouteSummary results={routeResults} />
            )}
          </>
        )}
        
        {activeTab === 'saved' && (
          <SavedRoutes onPreviewRoute={handlePreviewRoute} />
        )}

        {activeTab === 'profile' && (
          <Profile />
        )}
      </div>

      {/* Main Map Area */}
      <div className="flex-1 h-full relative z-[0]">
        <MapArea routeData={routeResults} />
      </div>
    </div>
  );
}

export default Dashboard;
