import requests
import json

OVERPASS_URL = "http://overpass-api.de/api/interpreter"
bbox = "12.85,77.45,13.15,77.80"

# Try different tag combinations to find the major lakes
queries = {
    "leisure=park with lake names": f"""
        [out:json][timeout:60];
        way["leisure"="park"]["name"~"Bellandur|Varthur|Ulsoor|Sankey|Madiwala|Hebbal"]({bbox});
        out geom;
    """,
    "water=lake": f"""
        [out:json][timeout:60];
        way["water"="lake"]({bbox});
        out geom;
    """,
    "landuse=reservoir": f"""
        [out:json][timeout:60];
        way["landuse"="reservoir"]({bbox});
        out geom;
    """,
    "Any feature with lake names": f"""
        [out:json][timeout:60];
        (
          way["name"~"Bellandur.*Lake|Varthur.*Lake|Ulsoor.*Lake|Sankey.*Tank|Madiwala.*Lake|Hebbal.*Lake"]({bbox});
          relation["name"~"Bellandur.*Lake|Varthur.*Lake|Ulsoor.*Lake|Sankey.*Tank|Madiwala.*Lake|Hebbal.*Lake"]({bbox});
        );
        out geom;
    """
}

all_features = []

for query_name, query in queries.items():
    print(f"\nTrying: {query_name}")
    try:
        response = requests.post(OVERPASS_URL, data={'data': query}, timeout=90)
        if response.status_code == 200:
            data = response.json()
            for element in data.get('elements', []):
                name = element.get('tags', {}).get('name', '')
                if name and 'geometry' in element:
                    coords = [[node['lon'], node['lat']] for node in element['geometry']]
                    if len(coords) >= 3:
                        if coords[0] != coords[-1]:
                            coords.append(coords[0])
                        all_features.append({
                            'type': 'Feature',
                            'geometry': {'type': 'Polygon', 'coordinates': [coords]},
                            'properties': {'name': name}
                        })
                        print(f"  ✓ Found: {name}")
    except Exception as e:
        print(f"  ✗ Error: {e}")

if all_features:
    # Load existing lakes
    with open('public/data/lakes.geojson', 'r') as f:
        existing = json.load(f)
    
    # Add new features
    existing_names = {f['properties']['name'] for f in existing['features']}
    for feature in all_features:
        if feature['properties']['name'] not in existing_names:
            existing['features'].append(feature)
            print(f"Added: {feature['properties']['name']}")
    
    # Save
    with open('public/data/lakes.geojson', 'w') as f:
        json.dump(existing, f, indent=2)
    
    print(f"\n✓ Total lakes: {len(existing['features'])}")
