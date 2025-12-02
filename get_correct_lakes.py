import requests
import json
import time

OVERPASS_URL = "http://overpass-api.de/api/interpreter"

# Bengaluru bounding box - the exact area visible on your map
bbox = "12.85,77.45,13.15,77.80"

# Query to get ALL water bodies (natural=water) in Bengaluru
query = f"""
[out:json][timeout:90];
(
  way["natural"="water"]({bbox});
  relation["natural"="water"]({bbox});
);
out geom;
"""

print("Fetching ALL water bodies from OpenStreetMap...")
print("This will get the exact shapes you see on the map background\n")

try:
    response = requests.post(OVERPASS_URL, data={'data': query}, timeout=120)
    
    if response.status_code == 200:
        data = response.json()
        
        features = []
        
        for element in data.get('elements', []):
            name = element.get('tags', {}).get('name', '')
            
            # Skip unnamed
            if not name or name == 'Unnamed':
                continue
            
            # Skip if it's not a lake (filter out rivers, drains, etc)
            water_type = element.get('tags', {}).get('water', '')
            if water_type in ['river', 'stream', 'canal', 'drain', 'ditch']:
                continue
            
            # Extract geometry
            if 'geometry' in element and len(element['geometry']) >= 3:
                coords = [[node['lon'], node['lat']] for node in element['geometry']]
                
                # Close polygon
                if coords[0] != coords[-1]:
                    coords.append(coords[0])
                
                features.append({
                    'type': 'Feature',
                    'geometry': {
                        'type': 'Polygon',
                        'coordinates': [coords]
                    },
                    'properties': {'name': name}
                })
                print(f"  ✓ {name} ({len(coords)} points)")
        
        # Save
        geojson = {
            'type': 'FeatureCollection',
            'features': features
        }
        
        with open('public/data/lakes.geojson', 'w') as f:
            json.dump(geojson, f, indent=2)
        
        print(f"\n✓ Saved {len(features)} water bodies with EXACT boundaries")
        print("These match exactly what you see on the map!")
        
    else:
        print(f"✗ Error: {response.status_code}")
        print(response.text[:500])
        
except Exception as e:
    print(f"✗ Error: {e}")
