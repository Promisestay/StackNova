/**
 * Eco-Route Logistics API Service Abstraction
 * ------------------------------------------
 * Integrates OpenStreetMap (Nominatim for Geocoding) 
 * and OSRM for Route Optimization.
 */

export const geocodeAddress = async (address) => {
  // Free OSM Geocoding
  const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`);
  const data = await response.json();
  if (data && data.length > 0) {
    return {
      lat: parseFloat(data[0].lat),
      lon: parseFloat(data[0].lon),
      display_name: data[0].display_name
    };
  }
  throw new Error(`Address not found: ${address}`);
};

export const calculateOptimizedRoute = async (stops, fuelRate = 8.0) => {
  // Geocode all stops
  const coordinates = [];
  for (const stop of stops) {
    try {
      const geo = await geocodeAddress(stop);
      coordinates.push(geo);
    } catch (e) {
      throw new Error(`Geocoding failed for: ${stop}. Try being more specific (e.g., 'Ikeja, Lagos, Nigeria').`);
    }
  }

  if (coordinates.length < 2) throw new Error("Need at least 2 valid stops.");

  // For OSRM, coordinates must be in lon,lat
  const coordsString = coordinates.map(c => `${c.lon},${c.lat}`).join(';');
  
  // OSRM Trip API acts as a Distance Matrix & Route Optimizer (TSP solver)
  // 'source=first' ensures we start at the first location and visit the rest
  // 'roundtrip=false' means we do not return to the start necessarily
  const response = await fetch(`https://router.project-osrm.org/trip/v1/driving/${coordsString}?source=first&roundtrip=false&geometries=geojson`);
  const data = await response.json();
  
  if (data.code !== 'Ok') {
    throw new Error("Could not calculate route. Ensure the points are reachable by road.");
  }

  const trip = data.trips[0];
  const distanceKm = (trip.distance / 1000).toFixed(1);
  const durationMins = Math.round(trip.duration / 60);
  
  // Basic fuel estimate
  const fuelLiter = ((distanceKm / 100) * fuelRate).toFixed(1);

  // OSRM returns waypoints in the order of the original coordinates.
  // wp.waypoint_index gives its new sequence index in the trip.
  const reorderedCoords = new Array(coordinates.length);
  data.waypoints.forEach((wp, index) => {
    reorderedCoords[wp.waypoint_index] = coordinates[index];
  });

  return {
    distance: `${distanceKm} km`,
    duration: `${Math.floor(durationMins / 60)}h ${durationMins % 60}m`,
    fuel: `${fuelLiter} L`,
    routeGeometry: trip.geometry.coordinates, // Array of [lon, lat] points for the path polyline
    optimizedStops: reorderedCoords
  };
};
