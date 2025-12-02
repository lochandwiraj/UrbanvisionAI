// Filter out unnamed features and keep only major lakes
const fs = require('fs');

// Major lakes in Bengaluru that we want to highlight
const MAJOR_LAKES = [
  'Bellandur Lake', 'Varthur Lake', 'Ulsoor Lake', 'Sankey Tank',
  'Madiwala Lake', 'Hebbal Lake', 'Yediyur Lake', 'Puttenahalli Lake',
  'Kaikondrahalli Lake', 'Jakkur Lake', 'Rachenahalli Lake',
  'Nagavara Lake', 'Agara Lake', 'Vengaiahkere Lake'
];

function filterFile(filename) {
  const data = JSON.parse(fs.readFileSync(`public/data/${filename}.geojson`, 'utf8'));
  
  // Filter out unnamed features
  data.features = data.features.filter(f => {
    const name = f.properties?.name;
    return name && name !== 'Unnamed' && name.trim() !== '';
  });
  
  console.log(`${filename}: ${data.features.length} named features`);
  fs.writeFileSync(`public/data/${filename}.geojson`, JSON.stringify(data, null, 2));
}

function filterLakes() {
  const data = JSON.parse(fs.readFileSync('public/data/lakes.geojson', 'utf8'));
  
  // Keep only features with names that include "Lake" or "Tank" or are in major lakes list
  data.features = data.features.filter(f => {
    const name = f.properties?.name;
    if (!name || name === 'Unnamed' || name.trim() === '') return false;
    
    const nameLower = name.toLowerCase();
    
    // Check if it's a major lake
    if (MAJOR_LAKES.some(lake => name.includes(lake.split(' ')[0]))) return true;
    
    // Keep if name contains "lake" or "tank" (not river, stream, pond)
    if (nameLower.includes('lake') || nameLower.includes('tank') || nameLower.includes('kere')) {
      // Exclude rivers and streams
      if (nameLower.includes('river') || nameLower.includes('stream') || 
          nameLower.includes('drain') || nameLower.includes('canal')) {
        return false;
      }
      return true;
    }
    
    return false;
  });
  
  console.log(`lakes: ${data.features.length} major lakes (filtered from 3488)`);
  fs.writeFileSync('public/data/lakes.geojson', JSON.stringify(data, null, 2));
}

console.log('Filtering data...\n');
filterFile('hospitals');
filterFile('schools');
filterFile('parks');
filterLakes();
console.log('\nDone! Refresh your browser.');
