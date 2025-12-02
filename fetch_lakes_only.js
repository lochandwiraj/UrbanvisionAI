// Fetch only the actual lake water bodies
const https = require('https');
const fs = require('fs');

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';

// Bengaluru bounding box
const BBOX = '12.8,77.4,13.2,77.8';

const lakesQuery = `
[out:json][timeout:60];
(
  way["natural"="water"]["name"~"Bellandur|Varthur|Ulsoor|Sankey|Madiwala|Hebbal|Yediyur|Puttenahalli|Kaikondrahalli|Jakkur|Nagavara|Agara"](${BBOX});
  way["water"="lake"]["name"~"Bellandur|Varthur|Ulsoor|Sankey|Madiwala|Hebbal|Yediyur|Puttenahalli|Kaikondrahalli|Jakkur|Nagavara|Agara"](${BBOX});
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

function convertToGeoJSON(osmData) {
  const features = [];
  const seen = new Set();
  
  osmData.elements.forEach(el => {
    const name = el.tags?.name;
    if (!name || !el.geometry) return;
    
    // Skip duplicates
    if (seen.has(name)) return;
    seen.add(name);
    
    const coords = el.geometry.map(g => [g.lon, g.lat]);
    if (coords.length < 3) return;
    
    // Close the polygon
    if (coords[0][0] !== coords[coords.length-1][0] || coords[0][1] !== coords[coords.length-1][1]) {
      coords.push([...coords[0]]);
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
  console.log('Fetching actual lake water bodies...');
  try {
    const lakesData = await fetchOverpass(lakesQuery);
    const lakesGeoJSON = convertToGeoJSON(lakesData);
    
    if (lakesGeoJSON.features.length > 0) {
      fs.writeFileSync('public/data/lakes.geojson', JSON.stringify(lakesGeoJSON, null, 2));
      console.log(`✓ Saved ${lakesGeoJSON.features.length} lakes:`);
      lakesGeoJSON.features.forEach(f => console.log(`  - ${f.properties.name}`));
    } else {
      console.log('✗ No lakes found, keeping existing data');
    }
  } catch (err) {
    console.error('✗ Error:', err.message);
  }
}

main();
