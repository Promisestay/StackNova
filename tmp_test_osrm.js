const fetch = require('node-fetch');

async function testOSRM() {
  const coordsString = "3.3792,6.5244;3.3792,6.6;3.4,6.5";
  const url = `https://router.project-osrm.org/trip/v1/driving/${coordsString}?source=first&roundtrip=false&geometries=geojson`;
  console.log("Fetching", url);
  const response = await fetch(url);
  const data = await response.json();
  console.log(JSON.stringify(data.waypoints, null, 2));
}

testOSRM();
