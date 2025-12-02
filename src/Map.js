import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polygon, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function Map() {
  const [layers, setLayers] = useState({
    hospitals: true,
    schools: true,
    parks: true,
    lakes: true,
    heatmap: false,
    recommendations: false
  });

  const [hospitals, setHospitals] = useState([]);
  const [schools, setSchools] = useState([]);
  const [parks, setParks] = useState([]);
  const [lakes, setLakes] = useState([]);
  const [gaps, setGaps] = useState([]);   // 🔥 NEW: Heatmap points

  // Load all GeoJSON files on mount
  useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/data/hospitals.geojson`)
      .then(res => res.json())
      .then(data => {
        const points = data.features.map(f => ({
          lat: f.geometry.coordinates[1],
          lng: f.geometry.coordinates[0],
          name: f.properties.name || 'Hospital'
        }));
        setHospitals(points);
      })
      .catch(err => console.error('Error loading hospitals:', err));

    fetch(`${process.env.PUBLIC_URL}/data/schools.geojson`)
      .then(res => res.json())
      .then(data => {
        const points = data.features.map(f => ({
          lat: f.geometry.coordinates[1],
          lng: f.geometry.coordinates[0],
          name: f.properties.name || 'School'
        }));
        setSchools(points);
      })
      .catch(err => console.error('Error loading schools:', err));

    fetch(`${process.env.PUBLIC_URL}/data/parks.geojson`)
      .then(res => res.json())
      .then(data => {
        const polygons = data.features.map(f => ({
          coords: f.geometry.coordinates[0].map(c => [c[1], c[0]]),
          name: f.properties.name || 'Park'
        }));
        setParks(polygons);
      })
      .catch(err => console.error('Error loading parks:', err));

    fetch(`${process.env.PUBLIC_URL}/data/lakes.geojson`)
      .then(res => res.json())
      .then(data => {
        const polygons = data.features.map(f => ({
          coords:
            f.geometry.type === 'Polygon'
              ? f.geometry.coordinates[0].map(c => [c[1], c[0]])
              : f.geometry.coordinates[0][0].map(c => [c[1], c[0]]),
          name: f.properties.name || 'Lake'
        }));
        setLakes(polygons);
      })
      .catch(err => console.error('Error loading lakes:', err));

    // 🔥 NEW: Load Gaps Heatmap
    fetch(`${process.env.PUBLIC_URL}/data/gaps.geojson`)
      .then(res => res.json())
      .then(data => {
        const points = data.features.map(f => ({
          lat: f.geometry.coordinates[1],
          lng: f.geometry.coordinates[0],
          ...f.properties  // Include all properties
        }));
        setGaps(points);
      })
      .catch(err => console.error('Error loading gaps:', err));
  }, []);

  // AI Recommendations
  const recommendations = [
    { lat: 12.85, lng: 77.72, name: "Whitefield Extension", build: "🏥 Multi-Specialty Hospital", impact: "120,000 people", cost: "₹45 Cr" },
    { lat: 13.05, lng: 77.48, name: "Yelahanka Satellite", build: "🏫 Government School + 🌳 Community Park", impact: "95,000 people", cost: "₹38 Cr" },
    { lat: 12.78, lng: 77.68, name: "Sarjapur Hub", build: "🏥 Primary Health Center", impact: "110,000 people", cost: "₹42 Cr" },
    { lat: 12.88, lng: 77.52, name: "JP Nagar Phase 9", build: "🌳 Urban Park + 💧 Lake Restoration", impact: "78,000 people", cost: "₹35 Cr" },
    { lat: 13.10, lng: 77.62, name: "Devanahalli Corridor", build: "🏥 Hospital + 🏫 School Complex", impact: "85,000 people", cost: "₹40 Cr" }
  ];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
      {/* MAP */}
      <MapContainer center={[12.9716, 77.5946]} zoom={11} style={{ width: '100%', height: '100%' }}>
        
        {/* Tile Layer */}
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 🔥 Heatmap: Infrastructure Gaps - RENDER FIRST (BOTTOM LAYER) */}
        {layers.heatmap && gaps.map((g, i) => {
          const severity = g.severity || 1;
          const color = severity >= 3 ? '#cc0000' : severity >= 2 ? '#ff3333' : '#ff6666';
          const radius = severity >= 3 ? 25 : severity >= 2 ? 18 : 12;
          
          return (
            <CircleMarker
              key={`g-${i}`}
              center={[g.lat, g.lng]}
              radius={radius}
              fillColor={color}
              color="#990000"
              weight={2}
              fillOpacity={0.3}
            >
              <Popup>
                <div style={{minWidth: '200px'}}>
                  <strong>⚠️ Infrastructure Gap</strong><br />
                  <div style={{background: '#00ff00', color: '#000', padding: '5px', margin: '8px 0', borderRadius: '3px', fontWeight: 'bold'}}>
                    ✅ {g.recommendation}
                  </div>
                  <strong>Missing:</strong> {(g.missing || []).join(', ')}<br />
                  <hr style={{margin: '8px 0', border: '1px solid #ccc'}} />
                  <strong>Distances:</strong><br />
                  🏥 Hospital: {g.hospital_km} km<br />
                  🏫 School: {g.school_km} km<br />
                  🌳 Park: {g.park_km} km<br />
                  💧 Lake: {g.lake_km} km
                </div>
              </Popup>
            </CircleMarker>
          );
        })}

        {/* Lakes - Major lakes with clear borders */}
        {layers.lakes && lakes.map((l, i) => (
          <Polygon
            key={`l-${i}`}
            positions={l.coords}
            pathOptions={{
              fillColor: '#87CEEB',
              fillOpacity: 0.6,
              color: '#0066CC',
              weight: 4
            }}
          >
            <Popup>
              <strong>💧 {l.name}</strong><br/>
              Major Lake in Bengaluru
            </Popup>
          </Polygon>
        ))}

        {/* Parks */}
        {layers.parks && parks.map((p, i) => (
          <Polygon
            key={`p-${i}`}
            positions={p.coords}
            pathOptions={{
              fillColor: '#00ff00',
              fillOpacity: 0.3,
              color: '#00aa00',
              weight: 2
            }}
          >
            <Popup><strong>🌳 {p.name}</strong></Popup>
          </Polygon>
        ))}

        {/* Schools */}
        {layers.schools && schools.map((s, i) => (
          <CircleMarker
            key={`s-${i}`}
            center={[s.lat, s.lng]}
            radius={6}
            fillColor="#0066ff"
            color="#ffffff"
            weight={2}
            fillOpacity={0.9}
          >
            <Popup><strong>🏫 {s.name}</strong></Popup>
          </CircleMarker>
        ))}

        {/* Hospitals - RENDER LAST (TOP LAYER) */}
        {layers.hospitals && hospitals.map((h, i) => (
          <CircleMarker
            key={`h-${i}`}
            center={[h.lat, h.lng]}
            radius={8}
            fillColor="#ff0000"
            color="#ffffff"
            weight={2}
            fillOpacity={0.9}
          >
            <Popup><strong>🏥 {h.name}</strong></Popup>
          </CircleMarker>
        ))}

        {/* AI Recommendations */}
        {layers.recommendations && recommendations.map((r, i) => (
          <CircleMarker
            key={`r-${i}`}
            center={[r.lat, r.lng]}
            radius={15}
            fillColor="#00ff00"
            color="#ffffff"
            weight={3}
            fillOpacity={0.8}
          >
            <Popup>
              <div style={{ minWidth: '250px' }}>
                <h3 style={{ color: '#00ff00', marginBottom: '10px' }}>
                  🎯 {r.name}
                </h3>
                <div style={{ background: '#00ff00', color: '#000', padding: '8px', marginBottom: '10px', borderRadius: '5px', fontWeight: 'bold' }}>
                  ✅ {r.build}
                </div>
                <p><strong>Impact:</strong> {r.impact}</p>
                <p><strong>Cost:</strong> {r.cost}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

      </MapContainer>

      {/* UI PANEL */}
      <div style={{
        position: 'absolute',
        top: 20,
        right: 20,
        background: 'rgba(0,0,0,0.85)',
        padding: '20px',
        borderRadius: '10px',
        color: 'white',
        zIndex: 1000,
        minWidth: '220px'
      }}>
        <h3 style={{ marginTop: 0 }}>🎛️ Layers</h3>

        {/* Toggle Buttons */}
        {[
          ['hospitals', '🏥 Hospitals', '#ff0000'],
          ['schools', '🏫 Schools', '#0066ff'],
          ['parks', '🌳 Parks', '#00ff00'],
          ['lakes', '💧 Lakes', '#00ffff'],
        ].map(([key, label, color]) => (
          <button
            key={key}
            onClick={() => setLayers({ ...layers, [key]: !layers[key] })}
            style={{
              width: '100%',
              padding: '10px',
              margin: '5px 0',
              background: layers[key] ? color : '#333',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {label} {layers[key] ? '✓' : '✗'}
          </button>
        ))}

        <hr style={{ margin: '15px 0', border: '1px solid #444' }} />

        {/* 🔥 Heatmap Button */}
        <button
          onClick={() => setLayers({ ...layers, heatmap: !layers.heatmap })}
          style={{
            width: '100%',
            padding: '12px',
            margin: '5px 0',
            background: layers.heatmap ? '#ff6600' : '#333',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🔥 Show Gaps {layers.heatmap ? '✓' : '✗'}
        </button>

        {/* AI Button */}
        <button
          onClick={() => setLayers({ ...layers, recommendations: !layers.recommendations })}
          style={{
            width: '100%',
            padding: '12px',
            margin: '5px 0',
            background: layers.recommendations ? 'linear-gradient(90deg, #00ff00, #008800)' : '#333',
            color: layers.recommendations ? 'black' : 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🤖 AI Recommendations
        </button>

      </div>
    </div>
  );
}

export default Map;
