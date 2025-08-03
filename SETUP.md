# 🚀 Agri-Lift Soil Insight - Complete Setup Guide

This guide will help you set up the Agri-Lift Soil Insight application on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)
- **MongoDB** (optional, for local database) - [Download here](https://www.mongodb.com/try/download/community)

## 🔧 Step-by-Step Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/agri-lift-soil-insight.git
cd agri-lift-soil-insight
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Environment Configuration

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
# Required: Google Maps API Key
VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here

# API Configuration
VITE_API_BASE_URL=http://localhost:8081

# Database (if using local MongoDB)
MONGODB_URI=mongodb://localhost:27017/agri-lift-soil-insight
```

### 5. Google Maps API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Static Maps API
   - Geocoding API
4. Create credentials (API Key)
5. Add the API key to your `.env` file

### 6. Database Setup (Optional)

If you want to use a local MongoDB:

```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod

# Or use MongoDB Atlas (cloud) - update MONGODB_URI in .env
```

## 🚀 Running the Application

### Option 1: Smart Start (Recommended)

```bash
npm run dev:smart
```

This will automatically:
- Install any missing dependencies
- Start both frontend and backend servers
- Open the application in your browser

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend-only
```

### 3. Access the Application

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:8081

## 🔍 Troubleshooting

### Common Issues

1. **Port already in use:**
   ```bash
   # Kill processes on ports 8080 and 8081
   npx kill-port 8080 8081
   ```

2. **Node modules issues:**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   
   # For backend
   cd backend
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **SWC/Vite issues:**
   ```bash
   # Rebuild native modules
   npm rebuild @swc/core
   ```

4. **MongoDB connection issues:**
   - Ensure MongoDB is running
   - Check the MONGODB_URI in .env
   - Use MongoDB Atlas for cloud database

### Environment Variables Not Working

Make sure your `.env` file is in the root directory and contains:
```env
VITE_GOOGLE_MAPS_API_KEY=your_key_here
VITE_API_BASE_URL=http://localhost:8081
```

## 📱 Features to Test

1. **Survey Number Validation**: Try entering different formats
2. **GPS Integration**: Click "Detect Location" button
3. **Satellite View**: Should show placeholder content, then real data after GPS
4. **Step Navigation**: Click on different steps in crop allocation
5. **Multi-language**: Test language switching

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues:
1. Check this setup guide
2. Look at the troubleshooting section
3. Create an issue on GitHub
4. Contact the development team

---

**Happy Farming! 🌾**
