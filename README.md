# Bengaluru Urban Intelligence Platform

An interactive geospatial visualization platform that analyzes infrastructure gaps and provides AI-powered recommendations for urban planning in Bengaluru.

## 🎯 Overview

This platform uses real data from OpenStreetMap to visualize and analyze infrastructure distribution across Bengaluru, identifying underserved areas and recommending optimal locations for new facilities.

## ✨ Features

### 📊 Interactive Map Layers
- **🏥 Hospitals** - 1,961 hospitals and clinics with exact locations
- **🏫 Schools** - 1,378 educational institutions
- **🌳 Parks** - 507 parks and green spaces
- **💧 Lakes** - 168 major water bodies with actual boundaries

### 🔥 Infrastructure Gap Analysis
- Identifies areas lacking essential infrastructure
- Shows distance to nearest facilities (hospitals, schools, parks, lakes)
- Color-coded severity levels (Critical, High, Medium)
- Provides specific recommendations for each gap location

### 🤖 AI Recommendations
- 5 strategic locations for new infrastructure
- Detailed recommendations on what to build
- Impact analysis (population served)
- Cost estimates for each project

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Python 3.x (for data processing scripts)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bengaluru-demo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 📁 Project Structure

```
bengaluru-demo/
├── public/
│   └── data/
│       ├── hospitals.geojson    # Hospital locations
│       ├── schools.geojson      # School locations
│       ├── parks.geojson        # Park boundaries
│       ├── lakes.geojson        # Lake boundaries
│       └── gaps.geojson         # Infrastructure gap analysis
├── src/
│   ├── App.js                   # Main application component
│   ├── Map.js                   # Interactive map component
│   ├── Landing.js               # Landing page
│   ├── LoadingScreen.js         # Loading animation
│   └── index.css                # Global styles
├── calculate_comprehensive_gaps.py  # Gap analysis script
├── get_all_hospitals_split.py      # Hospital data fetcher
├── filter_important_lakes.py       # Lake data processor
└── README.md
```

## 🛠️ Data Processing Scripts

### Fetch Hospital Data
```bash
python get_all_hospitals_split.py
```
Fetches all hospitals and clinics from OpenStreetMap in Bengaluru.

### Calculate Infrastructure Gaps
```bash
python calculate_comprehensive_gaps.py
```
Analyzes infrastructure distribution and identifies underserved areas.

### Filter Lake Data
```bash
python filter_important_lakes.py
```
Processes water body data to show only major lakes.

## 📊 Data Sources

- **OpenStreetMap** - Primary data source for all infrastructure
- **ISRO Bhuvan** - Satellite imagery and geospatial data
- **Real-time Analysis** - Gap calculations based on actual distances

## 🎨 Features in Detail

### Layer Controls
Toggle different infrastructure layers on/off to focus on specific aspects:
- Click layer buttons to show/hide
- All layers can be viewed simultaneously
- Smooth transitions and animations

### Show Gaps Feature
- **194 gap points** across Bengaluru
- **Color coding**:
  - Dark Red: 3+ infrastructure types missing
  - Red: 2 types missing
  - Light Red: 1 type missing
- **Detailed information** on click:
  - What's missing
  - Distances to nearest facilities
  - Priority recommendation

### AI Recommendations
Strategic locations identified for maximum impact:
1. **Whitefield Extension** - Multi-Specialty Hospital
2. **Yelahanka Satellite** - School + Community Park
3. **Sarjapur Hub** - Primary Health Center
4. **JP Nagar Phase 9** - Urban Park + Lake Restoration
5. **Devanahalli Corridor** - Hospital + School Complex

## 🔧 Technologies Used

- **React** - Frontend framework
- **React Leaflet** - Interactive maps
- **OpenStreetMap** - Base map tiles
- **Python** - Data processing
- **GeoJSON** - Geospatial data format

## 📈 Statistics

- **1,961** Hospitals and clinics
- **1,378** Schools
- **507** Parks
- **168** Major lakes
- **194** Infrastructure gap points identified
- **2.1 Million** Data points analyzed

## 🎯 Use Cases

1. **Urban Planning** - Identify where new infrastructure is needed
2. **Policy Making** - Data-driven decisions for resource allocation
3. **Public Awareness** - Visualize infrastructure distribution
4. **Research** - Analyze urban development patterns
5. **Investment Planning** - Identify high-impact project locations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to GitHub Pages
```bash
npm run deploy
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 👥 Credits

- Built with real government data
- OpenStreetMap contributors
- ISRO Bhuvan for satellite imagery
- React and Leaflet communities

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Note**: This is a demonstration platform. All recommendations are based on geospatial analysis and should be validated with local authorities and detailed feasibility studies before implementation.
