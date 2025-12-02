import json
import math

# Load all data
with open('public/data/hospitals.geojson', 'r', encoding='utf-8') as f:
    hospitals = json.load(f)

with open('public/data/schools.geojson', 'r', encoding='utf-8') as f:
    schools = json.load(f)

with open('public/data/parks.geojson', 'r', encoding='utf-8') as f:
    parks = json.load(f)

with open('public/data/lakes.geojson', 'r', encoding='utf-8') as f:
    lakes = json.load(f)

# Extract coordinates
def extract_coords(features):
    coords = []
    for feature in features:
        if feature['geometry']['type'] == 'Point':
            coords.append(feature['geometry']['coordinates'])
        elif feature['geometry']['type'] == 'Polygon':
            poly_coords = feature['geometry']['coordinates'][0]
            center_lon = sum(c[0] for c in poly_coords) / len(poly_coords)
            center_lat = sum(c[1] for c in poly_coords) / len(poly_coords)
            coords.append([center_lon, center_lat])
    return coords

hospital_coords = extract_coords(hospitals['features'])
school_coords = extract_coords(schools['features'])
park_coords = extract_coords(parks['features'])
lake_coords = extract_coords(lakes['features'])

print(f"Loaded: {len(hospital_coords)} hospitals, {len(school_coords)} schools, {len(park_coords)} parks, {len(lake_coords)} lakes")

# Grid
lat_min, lat_max = 12.80, 13.15
lon_min, lon_max = 77.40, 77.80
grid_size = 0.02

gap_features = []

for lat in [lat_min + i * grid_size for i in range(int((lat_max - lat_min) / grid_size))]:
    for lon in [lon_min + i * grid_size for i in range(int((lon_max - lon_min) / grid_size))]:
        
        # Calculate distances
        min_hospital_dist = min([math.sqrt((lat - h[1])**2 + (lon - h[0])**2) for h in hospital_coords])
        min_school_dist = min([math.sqrt((lat - s[1])**2 + (lon - s[0])**2) for s in school_coords])
        min_park_dist = min([math.sqrt((lat - p[1])**2 + (lon - p[0])**2) for p in park_coords])
        min_lake_dist = min([math.sqrt((lat - l[1])**2 + (lon - l[0])**2) for l in lake_coords])
        
        # Determine gaps and recommendations
        gaps = []
        recommendations = []
        
        if min_hospital_dist > 0.03:  # >3km
            gaps.append('hospital')
            recommendations.append('🏥 Hospital')
        
        if min_school_dist > 0.02:  # >2km
            gaps.append('school')
            recommendations.append('🏫 School')
        
        if min_park_dist > 0.015:  # >1.5km
            gaps.append('park')
            recommendations.append('🌳 Park')
        
        if min_lake_dist > 0.025:  # >2.5km
            gaps.append('lake')
            recommendations.append('💧 Lake/Water Body')
        
        # Only add if there's at least one gap
        if gaps:
            # Determine priority recommendation (worst gap)
            distances = {
                'hospital': min_hospital_dist,
                'school': min_school_dist,
                'park': min_park_dist,
                'lake': min_lake_dist
            }
            
            # Find the infrastructure type that's furthest away
            priority_type = max(gaps, key=lambda x: distances[x])
            priority_map = {
                'hospital': '🏥 Build Hospital',
                'school': '🏫 Build School',
                'park': '🌳 Create Park',
                'lake': '💧 Restore Water Body'
            }
            
            gap_features.append({
                'type': 'Feature',
                'geometry': {
                    'type': 'Point',
                    'coordinates': [lon, lat]
                },
                'properties': {
                    'missing': gaps,
                    'recommendation': priority_map[priority_type],
                    'priority': priority_type,
                    'hospital_km': round(min_hospital_dist * 111, 1),
                    'school_km': round(min_school_dist * 111, 1),
                    'park_km': round(min_park_dist * 111, 1),
                    'lake_km': round(min_lake_dist * 111, 1),
                    'severity': len(gaps)
                }
            })

# Save
output = {
    'type': 'FeatureCollection',
    'features': gap_features
}

with open('public/data/gaps.geojson', 'w') as f:
    json.dump(output, f, indent=2)

print(f"\n✓ Created {len(gap_features)} gap points with recommendations")
print("Saved to public/data/gaps.geojson")
