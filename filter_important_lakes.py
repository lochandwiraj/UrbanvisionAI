import json

# Read current data
with open('public/data/lakes.geojson', 'r') as f:
    data = json.load(f)

# Filter criteria: keep only significant lakes
# Remove: swimming pools, fountains, small tanks, temple ponds, etc.
skip_keywords = [
    'Swimming Pool', 'Fountain', 'Temple', 'Kalyani', 'Pond', 'Tank' 'Water Tank',
    'Immersion', 'Leachate', 'Ground', 'Pool', 'RWH', 'quarry', 'pit',
    'Thorai', 'Vrishabhavati', 'Vrishabavathi'  # These are rivers/drains
]

important_lakes = []

for feature in data['features']:
    name = feature['properties']['name']
    
    # Skip if contains skip keywords
    if any(keyword.lower() in name.lower() for keyword in skip_keywords):
        continue
    
    # Keep if it's a significant lake (has "Lake" or "Kere" in name)
    if 'Lake' in name or 'Kere' in name or 'lake' in name:
        important_lakes.append(feature)
        print(f"✓ {name}")

# Save filtered data
filtered_data = {
    'type': 'FeatureCollection',
    'features': important_lakes
}

with open('public/data/lakes.geojson', 'w') as f:
    json.dump(filtered_data, f, indent=2)

print(f"\n✓ Filtered to {len(important_lakes)} important lakes")
print("Removed small ponds, swimming pools, fountains, etc.")
