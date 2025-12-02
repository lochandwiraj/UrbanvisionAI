// Fetch accurate hospital and lake data from OpenStreetMap
const https = require('https');
const fs = require('fs');

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';

// Fetch specific major hospitals by name
const hospitalQuery = `
[out:json][timeout:60];
area["name"="Bengaluru"]->.a;
(
  nwr["amenity"="hospital"]["name"~"Victoria|Manipal|Apollo|Fortis|Sakra|Narayana|St.*John|Mallya|Bowring|Columbia|BGS|Ramaiah|Sparsh|Cloudnine|Jayadeva"](area.a);
);
out center;
`;

// Fetch major lakes by name
const lakesQuery = `
[out:json][timeout:60];
area["name"="Bengaluru"]->.a;
(
  way["name"~"Bellandur.*Lake|Varthur.*Lake|Ulsoor.*Lake|Sankey.*Tank|Madiwala.*Lake|Hebbal.*Lake|Yediyur.*Lake|Puttenahalli.*Lake|Kaikondrahalli.*Lake|Jakkur.*Lake|Nagavara.*Lake|Agara.*Lake"](area.a);
  relation["name"~"Bellandur.*Lake|Varthur.*Lake|Ulsoor.*Lake|Sankey.*Tank|Madiwala.*Lake|Hebbal.*Lake|Yediyur.*Lake|Puttenahalli.*Lake|Kaikondrahalli.*Lake|Jakkur.*Lake|Nagavara.*Lake|Agara.*Lake"](area.a);
);
out geom;
`;

function fetchOverpass(query) {
  return new Promise((resolve, reject) => {
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(query)
      }
    };

    const req = https.request(OVERPASS_URL, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on('error', reject);
    req.write(query);
    req.end();
  });
}

function convertHospitalsToGeoJSON(osmData) {
  const features = [];
  
  osmData.elements.forEach(el => {
    const name = el.tags?.name;
    if (!name) return;
    
    let coords;
    if (el.type === 'node') {
      coords = [el.lon, el.lat];
    } else if (el.center) {
      coords = [el.center.lon, el.center.lat];
    } else {
      return;
    }
    
    features.push({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: coords },
      properties: { name }
    });
  });
  
  return { type: 'FeatureCollection', features };
}

function convertLakesToGeoJSON(osmData) {
  const features = [];
  
  osmData.elements.forEach(el => {
    const name = el.tags?.name;
    if (!name || !el.geometry) return;
    
    const coords = el.geometry.map(g => [g.lon, g.lat]);
    if (coords.length < 3) return;
    
    // Close the polygon if not already closed
    if (coords[0][0] !== coords[coords.length-1][0] || coords[0][1] !== coords[coords.length-1][1]) {
      coords.push(coords[0]);
    }
    
    features.push({
      type: 'Feature',
      geometry: { type: 'Polygon', coordinates: [coords] },
      properties: { name }
    });
  });
  
  return { type: 'FeatureCollection', features };
}

async function main() {
  console.log('Fetching accurate hospital locations...');
  try {
    const hospitalData = await fetchOverpass(hospitalQuery);
    const hospitalsGeoJSON = convertHospitalsToGeoJSON(hospitalData);
    fs.writeFileSync('public/data/hospitals.geojson', JSON.stringify(hospitalsGeoJSON, null, 2));
    console.log(`✓ Saved ${hospitalsGeoJSON.features.length} hospitals with accurate locations`);
  } catch (err) {
    console.error('✗ Error fetching hospitals:', err.message);
  }
  
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  console.log('\nFetching accurate lake boundaries...');
  try {
    const lakesData = await fetchOverpass(lakesQuery);
    const lakesGeoJSON = convertLakesToGeoJSON(lakesData);
    fs.writeFileSync('public/data/lakes.geojson', JSON.stringify(lakesGeoJSON, null, 2));
    console.log(`✓ Saved ${lakesGeoJSON.features.length} lakes with actual shapes`);
  } catch (err) {
    console.error('✗ Error fetching lakes:', err.message);
  }
  
  console.log('\nDone! Refresh your browser.');
}

main();
