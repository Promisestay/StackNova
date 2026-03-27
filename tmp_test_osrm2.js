const coordinates = ['A', 'B', 'C'];
const waypoints = [
  { waypoint_index: 0 },
  { waypoint_index: 2 },
  { waypoint_index: 1 }
];

const reorderedCoords = new Array(coordinates.length);
waypoints.forEach((wp, index) => {
  reorderedCoords[wp.waypoint_index] = coordinates[index];
});

console.log(reorderedCoords); // Should be ['A', 'C', 'B']
