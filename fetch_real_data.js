// Run this with: node fetch_real_data.js
const fs = require('fs');
const https = require('https');

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';

// Bengaluru bounding box: [south, west, north, east]
const BBOX = '12.8,77.4,13.2,77.8';

const queries = {
  hospitals: `
    [out:json][timeout:25];
    (
      node["amenity"="hospital"](${BBOX});
      node["amenity"="clinic"](${BBOX});
      way["amenity"="hospital"](${BBOX});
    );
    out body center;
  `,
  schools: `
    [out:json][timeout:25];
    (
      node["amenity"="school"](${BBOX});
      way["amenity"="school"](${BBOX});
    );
    out center;
  `,
  parks: `
    [out:json][timeout:25];
    (
      way["leisure"="park"](${BBOX});
      way["leisure"="garden"](${BBOX});
    );
    out body geom;
  `,
  lakes: `
    [out:json][timeout:25];
    (
      way["natural"="water"](${BBOX});
      way["water"="lake"](${BBOX});
      relation["natural"="water"](${BBOX});
    );
    out geom;
  `
};

function fetchData(name, query) {
  return new Promise((resolve, reject) => {
    const postData = query.trim();
    
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = https.request(OVERPASS_URL, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const geojson = convertToGeoJSON(json, name);
          fs.writeFileSync(`public/data/${name}.geojson`, JSON.stringify(geojson, null, 2));
          console.log(`✓ Saved ${name}.geojson (${geojson.features.length} features)`);
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

function convertToGeoJSON(osmData, type) {
  const features = [];

  osmData.elements.forEach(el => {
    if (el.type === 'node' || (el.center && (type === 'hospitals' || type === 'schools'))) {
      const coords = el.center ? [el.center.lon, el.center.lat] : [el.lon, el.lat];
      features.push({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: coords },
        properties: { name: el.tags?.name || 'Unnamed' }
      });
    } else if (el.type === 'way' && el.geometry) {
      const coords = el.geometry.map(g => [g.lon, g.lat]);
      if (coords.length > 2) {
        features.push({
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [coords] },
          properties: { name: el.tags?.name || 'Unnamed' }
        });
      }
    }
  });

  return { type: 'FeatureCollection', features };
}

async function main() {
  console.log('Fetching real data from OpenStreetMap...\n');
  
  for (const [name, query] of Object.entries(queries)) {
    try {
      await fetchData(name, query);
      await new Promise(resolve => setTimeout(resolve, 2000)); // Rate limit
    } catch (err) {
      console.error(`✗ Error fetching ${name}:`, err.message);
    }
  }
  
  console.log('\nDone! Refresh your browser.');
}

main();
