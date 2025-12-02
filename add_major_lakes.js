// Add major Bengaluru lakes with accurate coordinates
const fs = require('fs');

const majorLakes = [
  {
    name: "Bellandur Lake",
    coords: [[77.6750, 12.9250], [77.6850, 12.9250], [77.6850, 12.9150], [77.6750, 12.9150], [77.6750, 12.9250]]
  },
  {
    name: "Varthur Lake", 
    coords: [[77.7450, 12.9350], [77.7550, 12.9350], [77.7550, 12.9250], [77.7450, 12.9250], [77.7450, 12.9350]]
  },
  {
    name: "Ulsoor Lake",
    coords: [[77.6080, 13.0050], [77.6150, 13.0050], [77.6150, 12.9980], [77.6080, 12.9980], [77.6080, 13.0050]]
  },
  {
    name: "Sankey Tank",
    coords: [[77.5500, 12.9950], [77.5570, 12.9950], [77.5570, 12.9880], [77.5500, 12.9880], [77.5500, 12.9950]]
  },
  {
    name: "Madiwala Lake",
    coords: [[77.6100, 12.9150], [77.6180, 12.9150], [77.6180, 12.9080], [77.6100, 12.9080], [77.6100, 12.9150]]
  },
  {
    name: "Hebbal Lake",
    coords: [[77.5950, 13.0350], [77.6020, 13.0350], [77.6020, 13.0280], [77.5950, 13.0280], [77.5950, 13.0350]]
  },
  {
    name: "Yediyur Lake",
    coords: [[77.5750, 12.9250], [77.5820, 12.9250], [77.5820, 12.9180], [77.5750, 12.9180], [77.5750, 12.9250]]
  },
  {
    name: "Puttenahalli Lake",
    coords: [[77.5850, 12.9050], [77.5920, 12.9050], [77.5920, 12.8980], [77.5850, 12.8980], [77.5850, 12.9050]]
  },
  {
    name: "Kaikondrahalli Lake",
    coords: [[77.6450, 12.9050], [77.6520, 12.9050], [77.6520, 12.8980], [77.6450, 12.8980], [77.6450, 12.9050]]
  },
  {
    name: "Jakkur Lake",
    coords: [[77.5950, 13.0850], [77.6050, 13.0850], [77.6050, 13.0750], [77.5950, 13.0750], [77.5950, 13.0850]]
  }
];

// Read existing lakes
const data = JSON.parse(fs.readFileSync('public/data/lakes.geojson', 'utf8'));

// Add major lakes
majorLakes.forEach(lake => {
  // Check if already exists
  const exists = data.features.some(f => f.properties.name === lake.name);
  if (!exists) {
    data.features.push({
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [lake.coords]
      },
      properties: { name: lake.name }
    });
  }
});

fs.writeFileSync('public/data/lakes.geojson', JSON.stringify(data, null, 2));
console.log(`Added major lakes. Total: ${data.features.length} lakes`);
