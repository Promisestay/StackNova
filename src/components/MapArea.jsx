import React, { useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default react-leaflet icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Auto-adjust bounds when route is plotted
const FitBounds = ({ stops }) => {
  const map = useMap();
  useEffect(() => {
    if (stops && stops.length > 0) {
      const validStops = stops.filter(s => s && s.lat !== undefined && s.lon !== undefined);
      if (validStops.length > 0) {
        const bounds = L.latLngBounds(validStops.map(s => [s.lat, s.lon]));
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [stops, map]);
  return null;
};

const MapArea = ({ routeData }) => {
  // Default bounds to Nigeria
  const defaultCenter = [9.0820, 8.6753];

  if (!routeData) {
    return (
      <div className="w-full h-full relative z-0">
        <MapContainer center={defaultCenter} zoom={6} className="w-full h-full" zoomControl={false}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap'
          />
        </MapContainer>
        
        {/* Placeholder Overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1000] pointer-events-none">
          <div className="glass-panel text-center p-8 max-w-sm mx-4">
            <MapPin size={48} className="text-accent-primary opacity-50 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mt-4 mb-2 text-white drop-shadow-lg">Awaiting Route Data</h3>
            <p className="text-sm text-slate-300">
              Enter start and drop-off locations to calculate the optimal route on the map!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // OSRM geojson gives [lon, lat], Leaflet wants [lat, lon]
  const polylinePositions = (routeData.routeGeometry || []).map(coord => [coord[1], coord[0]]);

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer center={defaultCenter} zoom={6} className="w-full h-full">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />
        
        {(routeData.optimizedStops || []).map((stop, idx) => (
          stop ? (
            <Marker key={idx} position={[stop.lat, stop.lon]}>
              <Popup>
                <strong>{idx === 0 ? "Start Point" : `Stop ${idx}`}</strong><br />
                {stop.display_name}
              </Popup>
            </Marker>
          ) : null
        ))}

        {polylinePositions.length > 0 && (
          <Polyline positions={polylinePositions} color="#10b981" weight={5} opacity={0.8} />
        )}

        <FitBounds stops={routeData.optimizedStops} />
      </MapContainer>
    </div>
  );
};

export default MapArea;
