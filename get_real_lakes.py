import requests
import json
import time

# Overpass API endpoint
OVERPASS_URL = "http://overpass-api.de/api/interpreter"

# Query for major Bengaluru lakes
query = """
[out:json][timeout:60];
area["name"="Bengaluru"]->.a;
(
  way["natural"="water"]["name"](area.a);
  relation["natural"="water"]["name"](area.a);
);
out geom;
"""

print("Fetching lake data from OpenStreetMap...")
response = requests.post(OVERPASS_URL, data={'data': query})

if response.status_code == 200:
    data = response.json()
    
    features = []
    seen_names = set()
    
    for element in data.get('elements', []):
        name = element.get('tags', {}).get('name', '')
        
        # Filter for major lakes only
        if not name or 'Unnamed' in name:
            continue
            
        # Check if it's a major lake
        major_keywords = ['Bellandur', 'Varthur', 'Ulsoor', 'Sankey', 'Madiwala', 
                         'Hebbal', 'Yediyur', 'Puttenahalli', 'Kaikondrahalli', 
                         'Jakkur', 'Nagavara', 'Agara', 'Rachenahalli', 'Hulimavu']
        
        if not any(keyword.lower() in name.lower() for keyword in major_keywords):
            continue
            
        # Skip duplicates
        if name in seen_names:
            continue
        seen_names.add(name)
        
        # Extract geometry
        if element['type'] == 'way' and 'geometry' in element:
            coords = [[node['lon'], node['lat']] for node in element['geometry']]
            
            # Close polygon if needed
            if coords[0] != coords[-1]:
                coords.append(coords[0])
            
            if len(coords) >= 4:
                features.append({
                    'type': 'Feature',
                    'geometry': {
                        'type': 'Polygon',
                        'coordinates': [coords]
                    },
                    'properties': {'name': name}
                })
                print(f"  ✓ {name} ({len(coords)} points)")
    
    # Save to file
    geojson = {
        'type': 'FeatureCollection',
        'features': features
    }
    
    with open('public/data/lakes.geojson', 'w') as f:
        json.dump(geojson, f, indent=2)
    
    print(f"\n✓ Saved {len(features)} major lakes with actual boundaries")
    print("Refresh your browser!")
else:
    print(f"✗ Error: {response.status_code}")
    print(response.text[:200])
