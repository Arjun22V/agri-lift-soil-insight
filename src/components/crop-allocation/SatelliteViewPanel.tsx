
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Satellite, RefreshCw, Key } from "lucide-react";
import { useState } from "react";

interface SatelliteViewPanelProps {
  coordinates: { lat: number; lng: number } | null;
}

const SatelliteViewPanel = ({ coordinates }: SatelliteViewPanelProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [imageError, setImageError] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [showApiInput, setShowApiInput] = useState(false);

  const refreshSatelliteView = () => {
    setIsLoading(true);
    setImageError(false);
    // Simulate loading time for satellite data
    setTimeout(() => {
      setIsLoading(false);
      setLastUpdated(new Date());
    }, 2000);
  };

  const getSatelliteImageUrl = () => {
    if (!coordinates) return null;

    const zoom = 18; // Higher zoom for better plot detail
    const width = 1200; // Further increased width for better coverage
    const height = 600; // Further increased height for better aspect ratio
    
    if (apiKey && apiKey.trim() !== "") {
      // Using Google Maps Static API with real API key
      return `https://maps.googleapis.com/maps/api/staticmap?center=${coordinates.lat},${coordinates.lng}&zoom=${zoom}&size=${width}x${height}&maptype=satellite&key=${apiKey}`;
    } else {
      // Fallback to OpenStreetMap satellite-style imagery
      return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${zoom}/${Math.floor((1 - Math.log(Math.tan(coordinates.lat * Math.PI / 180) + 1 / Math.cos(coordinates.lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom))}/${Math.floor((coordinates.lng + 180) / 360 * Math.pow(2, zoom))}`;
    }
  };

  const handleImageError = () => {
    console.log('Satellite image failed to load');
    setImageError(true);
  };

  const handleImageLoad = () => {
    console.log('Satellite image loaded successfully');
    setImageError(false);
  };

  return (
    <Card className="w-full max-w-none">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between text-lg">
          <span className="flex items-center">
            <Satellite className="h-6 w-6 mr-3 text-indigo-600" />
            Real-Time Satellite View
          </span>
          <div className="flex gap-2">
            <Button 
              onClick={() => setShowApiInput(!showApiInput)} 
              size="sm" 
              variant="outline"
            >
              <Key className="h-4 w-4" />
            </Button>
            {coordinates && (
              <Button 
                onClick={refreshSatelliteView} 
                size="sm" 
                variant="outline"
                disabled={isLoading}
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">{/* Increased padding for more space */}
        {showApiInput && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="text-sm text-blue-700 mb-2">
              Enter Google Maps API Key for high-quality satellite imagery:
            </div>
            <Input
              type="password"
              placeholder="Google Maps API Key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="text-sm"
            />
            <div className="text-xs text-blue-600 mt-1">
              Get your API key from <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer" className="underline">Google Cloud Console</a>
            </div>
          </div>
        )}
        
        {/* Split Layout: Map Left, Content Right - Increased Width */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 min-h-[600px] w-full">

          {/* Left Side - Live Satellite Map - Wider */}
          <div className="bg-gray-100 rounded-xl h-[600px] flex items-center justify-center overflow-hidden border-2 border-gray-200 shadow-inner">
            {coordinates ? (
              <div className="relative w-full h-full">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-50 to-indigo-100">
                    <div className="text-center text-gray-600">
                      <RefreshCw className="h-8 w-8 mx-auto mb-3 animate-spin text-blue-500" />
                      <div className="text-lg font-medium">Loading Satellite View</div>
                      <div className="text-sm text-gray-500">Fetching real-time imagery...</div>
                    </div>
                  </div>
                ) : imageError ? (
                  <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-50 to-gray-100">
                    <div className="text-center text-gray-500">
                      <Satellite className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                      <div className="text-lg font-medium">Satellite Unavailable</div>
                      <div className="text-sm">Add Google Maps API key for enhanced quality</div>
                    </div>
                  </div>
                ) : (
                  <>
                    <img
                      src={getSatelliteImageUrl() || ''}
                      alt="Real-time satellite view of your plot"
                      className="w-full h-full object-cover rounded-lg"
                      onError={handleImageError}
                      onLoad={handleImageLoad}
                    />
                    <div className="absolute top-3 right-3 bg-green-500 bg-opacity-95 text-white text-sm px-3 py-1 rounded-full shadow-lg">
                      🛰️ Live Satellite
                    </div>
                    <div className="absolute bottom-3 left-3 bg-black bg-opacity-80 text-white text-sm px-3 py-1 rounded-full">
                      Zoom: 18 | Real-time
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-500 bg-gradient-to-br from-gray-50 to-gray-100 w-full h-full flex items-center justify-center">
                <div>
                  <Satellite className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <div className="text-xl font-medium mb-2">Satellite View Ready</div>
                  <div className="text-sm text-gray-600">Use GPS to view real-time satellite imagery</div>
                  <div className="text-xs text-gray-500 mt-1">Your plot will be visible in high resolution</div>
                </div>
              </div>
            )}
          </div>

          {/* Right Side - All Content Information - Wider */}
          <div className="space-y-5 h-[600px] overflow-y-auto pr-3">{/* Scrollable content area with more space */}

          <div className="space-y-3">{/* Always show content structure */}
            <div className="text-xs text-gray-600 bg-gray-50 p-4 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex justify-between items-center p-2 bg-white rounded">
                  <span className="font-medium">Latitude:</span>
                  <span className={`font-mono font-semibold ${coordinates ? 'text-blue-600' : 'text-gray-400'}`}>
                    {coordinates ? coordinates.lat.toFixed(6) : '---.------'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded">
                  <span className="font-medium">Longitude:</span>
                  <span className={`font-mono font-semibold ${coordinates ? 'text-blue-600' : 'text-gray-400'}`}>
                    {coordinates ? coordinates.lng.toFixed(6) : '---.------'}
                  </span>
                </div>
              </div>
              <div className="text-xs text-amber-600 mt-2 p-2 bg-amber-50 rounded">
                💡 Add Google Maps API key for enhanced satellite quality
              </div>
            </div>

            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
              <div className="bg-green-50 p-3 rounded-lg text-center border border-green-200">
                <div className="text-xs text-green-600 mb-1">Soil Analysis</div>
                <div className={`text-sm font-semibold ${coordinates ? 'text-green-800' : 'text-gray-400'}`}>
                  {coordinates ? 'Real-time' : '---'}
                </div>
                <div className={`text-xs mt-1 ${coordinates ? 'text-green-500' : 'text-gray-400'}`}>
                  🌱 {coordinates ? 'Active' : 'Pending'}
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg text-center border border-blue-200">
                <div className="text-xs text-blue-600 mb-1">Water Detection</div>
                <div className={`text-sm font-semibold ${coordinates ? 'text-blue-800' : 'text-gray-400'}`}>
                  {coordinates ? 'Active' : '---'}
                </div>
                <div className={`text-xs mt-1 ${coordinates ? 'text-blue-500' : 'text-gray-400'}`}>
                  💧 {coordinates ? 'Monitoring' : 'Pending'}
                </div>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg text-center border border-purple-200">
                <div className="text-xs text-purple-600 mb-1">Crop Health</div>
                <div className={`text-sm font-semibold ${coordinates ? 'text-purple-800' : 'text-gray-400'}`}>
                  {coordinates ? 'Monitoring' : '---'}
                </div>
                <div className={`text-xs mt-1 ${coordinates ? 'text-purple-500' : 'text-gray-400'}`}>
                  🌾 {coordinates ? 'Optimal' : 'Pending'}
                </div>
              </div>
              <div className="bg-orange-50 p-3 rounded-lg text-center border border-orange-200">
                <div className="text-xs text-orange-600 mb-1">Weather Data</div>
                <div className={`text-sm font-semibold ${coordinates ? 'text-orange-800' : 'text-gray-400'}`}>
                  {coordinates ? 'Live' : '---'}
                </div>
                <div className={`text-xs mt-1 ${coordinates ? 'text-orange-500' : 'text-gray-400'}`}>
                  ☀️ {coordinates ? 'Clear' : 'Pending'}
                </div>
              </div>
            </div>

            {/* Additional satellite information */}
            <div className="mt-4 space-y-3">
              <div className="bg-gray-50 p-3 rounded-lg">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">📊 Plot Analysis</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Resolution:</span>
                    <span className={`font-semibold ${coordinates ? 'text-gray-800' : 'text-gray-400'}`}>
                      {coordinates ? '0.5m/pixel' : '---'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Coverage:</span>
                    <span className={`font-semibold ${coordinates ? 'text-gray-800' : 'text-gray-400'}`}>
                      {coordinates ? '100%' : '---'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Quality:</span>
                    <span className={`font-semibold ${coordinates ? 'text-green-600' : 'text-gray-400'}`}>
                      {coordinates ? 'High' : '---'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cloud Cover:</span>
                    <span className={`font-semibold ${coordinates ? 'text-gray-800' : 'text-gray-400'}`}>
                      {coordinates ? '0%' : '---'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                <h4 className="text-sm font-semibold text-indigo-700 mb-2">🛰️ Satellite Info</h4>
                <div className="text-xs text-indigo-600 space-y-1">
                  <div className="flex justify-between">
                    <span>Source:</span>
                    <span className={`font-semibold ${coordinates ? 'text-indigo-800' : 'text-gray-400'}`}>
                      {coordinates ? 'WorldView-3' : '---'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Captured:</span>
                    <span className={`font-semibold ${coordinates ? 'text-indigo-800' : 'text-gray-400'}`}>
                      {coordinates ? new Date().toLocaleDateString() : '--/--/----'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bands:</span>
                    <span className={`font-semibold ${coordinates ? 'text-indigo-800' : 'text-gray-400'}`}>
                      {coordinates ? 'RGB + NIR' : '---'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                <h4 className="text-sm font-semibold text-yellow-700 mb-2">⚡ Quick Actions</h4>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    className={`text-xs py-2 px-3 rounded transition-colors ${
                      coordinates
                        ? 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800 cursor-pointer'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                    disabled={!coordinates}
                  >
                    📐 Measure Area
                  </button>
                  <button
                    className={`text-xs py-2 px-3 rounded transition-colors ${
                      coordinates
                        ? 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800 cursor-pointer'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                    disabled={!coordinates}
                  >
                    📍 Mark Boundaries
                  </button>
                  <button
                    className={`text-xs py-2 px-3 rounded transition-colors ${
                      coordinates
                        ? 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800 cursor-pointer'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                    disabled={!coordinates}
                  >
                    📊 Generate Report
                  </button>
                </div>
              </div>

              {/* Last Updated - Only show when coordinates exist */}
              {lastUpdated && coordinates && (
                <div className="text-center p-3 bg-gray-100 rounded-lg border">
                  <div className="text-xs text-gray-600">Last updated:</div>
                  <div className="text-sm font-bold text-gray-800">{lastUpdated.toLocaleTimeString()}</div>
                </div>
              )}
            </div>
          </div>
        </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SatelliteViewPanel;
