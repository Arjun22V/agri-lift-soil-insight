# 🌾 Agri-Lift Soil Insight

A comprehensive smart farming application that provides real-time soil analysis, crop allocation recommendations, and satellite monitoring for modern agriculture.

## ✨ Features

### 🔬 **Smart Soil Analysis**
- Real-time soil testing and analysis
- pH, nitrogen, phosphorus, and potassium level monitoring
- Soil type detection and recommendations
- Historical soil data tracking

### 🌱 **Intelligent Crop Allocation**
- AI-powered crop recommendations based on soil conditions
- GPS-based land mapping and area calculation
- Survey number validation (11-digit alphanumeric)
- Climate and soil type matching

### 🛰️ **Real-Time Satellite Monitoring**
- Live satellite imagery integration
- Plot analysis with high-resolution mapping
- Weather data integration
- Crop health monitoring

### 📊 **Advanced Analytics**
- Interactive data visualizations
- Growth tracking and predictions
- Yield optimization suggestions
- Market price integration

### 🌐 **Multi-language Support**
- English, Hindi, Telugu, and more
- Localized content for different regions

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/agri-lift-soil-insight.git
cd agri-lift-soil-insight
```

2. **Install dependencies:**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

3. **Environment Setup:**
Create a `.env` file in the root directory:
```env
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
VITE_API_BASE_URL=http://localhost:8081
```

4. **Start the application:**
```bash
# Option 1: Use the smart start script (recommended)
npm run dev:smart

# Option 2: Start manually
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
npm run dev:frontend-only
```

5. **Access the application:**
- Frontend: http://localhost:8080
- Backend API: http://localhost:8081

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Shadcn/ui** for UI components
- **Framer Motion** for animations
- **Recharts** for data visualization

### Backend
- **Node.js** with Express
- **MongoDB** for database
- **WebSocket** for real-time updates
- **Multer** for file uploads

## 📱 Key Features

### Survey Number Validation
- Accepts only 11-digit alphanumeric codes
- Real-time validation with error messages
- Uppercase conversion for consistency

### GPS Integration
- Automatic location detection
- Coordinate-based satellite imagery
- Real-time mapping capabilities

### Satellite View
- Always-visible content structure
- Dynamic data population after GPS activation
- High-resolution plot analysis

## 🔧 Configuration

### Google Maps API
To enable enhanced satellite imagery:
1. Get a Google Maps API key from Google Cloud Console
2. Enable Maps JavaScript API and Static Maps API
3. Add the key to your `.env` file

### Database Setup
The application uses MongoDB. Make sure you have MongoDB running locally or configure a cloud database connection.

## 📖 Usage Guide

1. **Land Details**: Enter your plot information and survey number
2. **GPS Mapping**: Use GPS to get accurate coordinates
3. **Soil Analysis**: View real-time soil conditions
4. **Crop Selection**: Get AI-powered crop recommendations
5. **Monitoring**: Track your crops with satellite imagery

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Google Maps API for satellite imagery
- OpenWeather API for weather data
- MongoDB for database solutions
- React and Vite communities

---

**Made with ❤️ for modern agriculture**
