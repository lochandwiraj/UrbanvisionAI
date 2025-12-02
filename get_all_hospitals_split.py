import requests
import json
import time

OVERPASS_URL = "http://overpass-api.de/api/interpreter"

# Split Bengaluru into 4 quadrants to avoid timeout
quadrants = [
    ("North-West", "12.95,77.4,13.2,77.6"),
    ("North-East", "12.95,77.6,13.2,77.8"),
    ("South-West", "12.8,77.4,12.95,77.6"),
    ("South-East", "12.8,77.6,12.95,77.8")
]

all_features = []
seen_names = set()

for quad_name, bbox in quadrants:
    print(f"\nFetching hospitals in {quad_name}...")
    
    query = f"""
    [out:json][timeout:60];
    (
      node["amenity"="hospital"]({bbox});
      way["amenity"="hospital"]({bbox});
      node["amenity"="clinic"]({bbox});
      way["amenity"="clinic"]({bbox});
    );
    out center;
    """
    
    try:
        response = requests.post(OVERPASS_URL, data={'data': query}, timeout=90)
        
        if response.status_code == 200:
            data = response.json()
            
            for element in data.get('elements', []):
                name = element.get('tags', {}).get('name', '')
                
                if not name or name == 'Unnamed' or name in seen_names:
                    continue
                
                seen_names.add(name)
                
                # Get coordinates
                if element['type'] == 'node':
                    coords = [element['lon'], element['lat']]
                elif 'center' in element:
                    coords = [element['center']['lon'], element['center']['lat']]
                else:
                    continue
                
                all_features.append({
                    'type': 'Feature',
                    'geometry': {'type': 'Point', 'coordinates': coords},
                    'properties': {'name': name}
                })
                print(f"  ✓ {name}")
        else:
            print(f"  ✗ Error: {response.status_code}")
        
        # Wait between requests to avoid rate limiting
        time.sleep(3)
        
    except Exception as e:
        print(f"  ✗ Error: {e}")

# Save all hospitals
geojson = {
    'type': 'FeatureCollection',
    'features': all_features
}

with open('public/data/hospitals.geojson', 'w') as f:
    json.dump(geojson, f, indent=2)

print(f"\n✓ Total: {len(all_features)} hospitals saved!")
print("Refresh your browser to see all hospitals!")
