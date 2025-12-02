import requests
import json

OVERPASS_URL = "http://overpass-api.de/api/interpreter"

# Bengaluru bounding box
bbox = "12.8,77.4,13.2,77.8"

query = f"""
[out:json][timeout:60];
(
  way["natural"="water"]["name"]({bbox});
  way["water"="lake"]["name"]({bbox});
  relation["natural"="water"]["name"]({bbox});
);
out geom;
"""

print("Fetching all named water bodies in Bengaluru...")
response = requests.post(OVERPASS_URL, data={'data': query})

if response.status_code == 200:
    data = response.json()
    
    features = []
    seen_names = set()
    
    for element in data.get('elements', []):
        name = element.get('tags', {}).get('name', '')
        
        if not name or 'Unnamed' in name or name in seen_names:
            continue
        
        # Skip if name contains these (roads, parks, not actual water)
        skip_keywords = ['Road', 'Park', 'Trail', 'Metro', 'Flyover', 'u/c', 'Reserve']
        if any(keyword in name for keyword in skip_keywords):
            continue
        
        seen_names.add(name)
        
        # Extract geometry
        if 'geometry' in element:
            coords = [[node['lon'], node['lat']] for node in element['geometry']]
            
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
                print(f"  ✓ {name}")
    
    geojson = {
        'type': 'FeatureCollection',
        'features': features
    }
    
    with open('public/data/lakes.geojson', 'w') as f:
        json.dump(geojson, f, indent=2)
    
    print(f"\n✓ Saved {len(features)} lakes")
else:
    print(f"✗ Error: {response.status_code}")
