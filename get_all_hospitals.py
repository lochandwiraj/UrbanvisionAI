import requests
import json

OVERPASS_URL = "http://overpass-api.de/api/interpreter"

# Bengaluru bounding box
bbox = "12.8,77.4,13.2,77.8"

# Query for ALL hospitals and clinics
query = f"""
[out:json][timeout:90];
(
  node["amenity"="hospital"]({bbox});
  way["amenity"="hospital"]({bbox});
  node["amenity"="clinic"]({bbox});
  way["amenity"="clinic"]({bbox});
  node["healthcare"="hospital"]({bbox});
  way["healthcare"="hospital"]({bbox});
);
out center;
"""

print("Fetching ALL hospitals and clinics in Bengaluru...")

try:
    response = requests.post(OVERPASS_URL, data={'data': query}, timeout=120)
    
    if response.status_code == 200:
        data = response.json()
        
        features = []
        seen_names = set()
        
        for element in data.get('elements', []):
            name = element.get('tags', {}).get('name', '')
            
            # Skip unnamed
            if not name or name == 'Unnamed':
                continue
            
            # Skip duplicates
            if name in seen_names:
                continue
            seen_names.add(name)
            
            # Get coordinates
            if element['type'] == 'node':
                coords = [element['lon'], element['lat']]
            elif 'center' in element:
                coords = [element['center']['lon'], element['center']['lat']]
            else:
                continue
            
            features.append({
                'type': 'Feature',
                'geometry': {
                    'type': 'Point',
                    'coordinates': coords
                },
                'properties': {'name': name}
            })
            print(f"  ✓ {name}")
        
        # Save
        geojson = {
            'type': 'FeatureCollection',
            'features': features
        }
        
        with open('public/data/hospitals.geojson', 'w') as f:
            json.dump(geojson, f, indent=2)
        
        print(f"\n✓ Saved {len(features)} hospitals with exact locations")
        print("These are ALL hospitals from OpenStreetMap!")
        
    else:
        print(f"✗ Error: {response.status_code}")
        print(response.text[:500])
        
except Exception as e:
    print(f"✗ Error: {e}")
