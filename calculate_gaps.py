import json
import math

# Load hospitals
with open('public/data/hospitals.geojson', 'r') as f:
    hospitals = json.load(f)

# Extract coordinates
hospital_coords = []
for feature in hospitals['features']:
    if feature['geometry']['type'] == 'Point':
        hospital_coords.append(feature['geometry']['coordinates'])
    elif feature['geometry']['type'] == 'LineString':
        # For "way" type from OSM - use center
        coords = feature['geometry']['coordinates']
        center = [
            sum(c[0] for c in coords) / len(coords),
            sum(c[1] for c in coords) / len(coords)
        ]
        hospital_coords.append(center)

print(f"Found {len(hospital_coords)} hospitals")

# Create grid over Bengaluru
lat_min, lat_max = 12.80, 13.15
lon_min, lon_max = 77.40, 77.80
grid_size = 0.02  # ~2km grid

gap_features = []

for lat in [lat_min + i * grid_size for i in range(int((lat_max - lat_min) / grid_size))]:
    for lon in [lon_min + i * grid_size for i in range(int((lon_max - lon_min) / grid_size))]:
        # Calculate distance to nearest hospital
        min_dist = float('inf')
        
        for h_coords in hospital_coords:
            h_lon, h_lat = h_coords[0], h_coords[1]
            # Simple Euclidean distance (good enough for demo)
            dist = math.sqrt((lat - h_lat)**2 + (lon - h_lon)**2)
            min_dist = min(min_dist, dist)
        
        # Mark as gap if more than 3km from hospital
        if min_dist > 0.03:  # ~3.3km
            intensity = min(min_dist * 25, 10)  # Scale for visualization
            gap_features.append({
                'type': 'Feature',
                'geometry': {
                    'type': 'Point',
                    'coordinates': [lon, lat]
                },
                'properties': {
                    'intensity': round(intensity, 2),
                    'distance_km': round(min_dist * 111, 2)  # Rough conversion to km
                }
            })

# Save
output = {
    'type': 'FeatureCollection',
    'features': gap_features
}

with open('public/data/gaps.geojson', 'w') as f:
    json.dump(output, f, indent=2)

print(f"Created {len(gap_features)} gap points")
print("Saved to public/data/gaps.geojson")