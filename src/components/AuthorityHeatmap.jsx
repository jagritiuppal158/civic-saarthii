import React, { useEffect, useState } from 'react';
import { MapPin, AlertTriangle, TrendingUp, Filter } from 'lucide-react';
import MapHeatmap from './MapHeatmap';

// Mock data generator for heatmap
const generateMockHeatmapData = () => {
  return [
    { lat: 28.6139, lng: 77.2090, intensity: 0.9, complaints: 45, type: 'Road Maintenance' },
    { lat: 28.5244, lng: 77.1855, intensity: 0.7, complaints: 28, type: 'Waste Management' },
    { lat: 28.6328, lng: 77.2197, intensity: 0.85, complaints: 38, type: 'Street Lighting' },
    { lat: 28.5355, lng: 77.3910, intensity: 0.6, complaints: 15, type: 'Water Supply' },
    { lat: 28.4595, lng: 77.0266, intensity: 0.4, complaints: 8, type: 'Park Maintenance' },
  ];
};

const AuthorityHeatmap = ({ setActiveView, complaints = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [heatmapData, setHeatmapData] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);

  useEffect(() => {
    // Keep mock zone data for the sidebar/stats panel
    setHeatmapData(generateMockHeatmapData());
  }, []);

  const categories = [
    'All',
    'Road Maintenance',
    'Street Lighting',
    'Waste Management',
    'Water Supply',
    'Park Maintenance'
  ];

  const filteredData = selectedCategory === 'All'
    ? heatmapData
    : heatmapData.filter(zone => zone.type === selectedCategory);

  const getIntensityColor = (intensity) => {
    if (intensity >= 0.8) return 'from-red-600 to-red-500';
    if (intensity >= 0.6) return 'from-orange-600 to-orange-500';
    if (intensity >= 0.4) return 'from-yellow-600 to-yellow-500';
    return 'from-green-600 to-green-500';
  };

  const getIntensityLabel = (intensity) => {
    if (intensity >= 0.8) return '🔴 Critical';
    if (intensity >= 0.6) return '🟠 High';
    if (intensity >= 0.4) return '🟡 Medium';
    return '🟢 Low';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-700 text-white">
        <div className="container mx-auto px-6 py-12">
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Authority Dashboard - Problem Zone Heatmap
          </h1>
          <p className="text-blue-100 text-xl" style={{ fontFamily: 'Charter, Georgia, serif' }}>
            Monitor complaint density and identify high-priority zones
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Filter Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Filter className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-800">Filter by Category</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-red-600">
            <AlertTriangle className="w-8 h-8 text-red-600 mb-3" />
            <h3 className="text-gray-600 font-semibold mb-2">Critical Zones</h3>
            <p className="text-5xl font-bold text-red-700">
              {filteredData.filter(z => z.intensity >= 0.8).length}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-orange-600">
            <TrendingUp className="w-8 h-8 text-orange-600 mb-3" />
            <h3 className="text-gray-600 font-semibold mb-2">Total Complaints</h3>
            <p className="text-5xl font-bold text-orange-700">
              {filteredData.reduce((sum, z) => sum + z.complaints, 0)}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
            <MapPin className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="text-gray-600 font-semibold mb-2">Zones Tracked</h3>
            <p className="text-5xl font-bold text-blue-700">
              {filteredData.length}
            </p>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Problem Zone Distribution</h2>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Interactive Leaflet Map — receives real complaints for live pins */}
            <div className="lg:col-span-2">
              <MapHeatmap selectedCategory={selectedCategory} complaints={complaints} />
              <div className="mt-4 text-xs text-gray-500 bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">📍 Intensity Legend:</p>
                <div className="space-y-1">
                  <p><span className="inline-block w-4 h-4 bg-red-600 rounded mr-2"></span> Critical (0.8+) - Immediate Action Required</p>
                  <p><span className="inline-block w-4 h-4 bg-orange-500 rounded mr-2"></span> High (0.6-0.79) - Priority Areas</p>
                  <p><span className="inline-block w-4 h-4 bg-yellow-500 rounded mr-2"></span> Medium (0.4-0.59) - Monitor Closely</p>
                  <p><span className="inline-block w-4 h-4 bg-green-600 rounded mr-2"></span> Low (&lt;0.4) - Under Control</p>
                </div>
              </div>
            </div>

            {/* Zones List */}
            <div className="overflow-y-auto h-96 pr-2 border-l-2 border-gray-100 pl-4">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Zones ({filteredData.length})</h3>
              <div className="space-y-3">
                {filteredData.map((zone, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedZone(zone)}
                    className={`p-3 rounded-lg cursor-pointer transition-all border-2 ${
                      selectedZone === zone
                        ? 'border-blue-600 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm">{zone.type}</h4>
                        <p className="text-xs text-gray-500 mt-1">📍 {zone.complaints} complaints</p>
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                        zone.intensity >= 0.8 ? 'bg-red-100 text-red-700' :
                        zone.intensity >= 0.6 ? 'bg-orange-100 text-orange-700' :
                        zone.intensity >= 0.4 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {(zone.intensity * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Zone Details */}
        {selectedZone && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Zone Details - {selectedZone.type}
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-4">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="border-l-4 border-blue-600 pl-4 py-2">
                    <p className="text-gray-600 text-sm">Coordinates</p>
                    <p className="font-bold text-gray-800">{selectedZone.lat.toFixed(4)}, {selectedZone.lng.toFixed(4)}</p>
                  </div>
                  <div className="border-l-4 border-orange-600 pl-4 py-2">
                    <p className="text-gray-600 text-sm">Total Complaints</p>
                    <p className="font-bold text-2xl text-orange-700">{selectedZone.complaints}</p>
                  </div>
                  <div className="border-l-4 border-emerald-600 pl-4 py-2">
                    <p className="text-gray-600 text-sm">Complaint Density</p>
                    <p className="font-bold text-2xl text-emerald-700">{(selectedZone.intensity * 100).toFixed(0)}%</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-4">Recommended Actions</h4>
                <ul className="space-y-2">
                  {selectedZone.intensity >= 0.8 && (
                    <>
                      <li className="flex gap-2 text-gray-700">
                        <span className="text-red-600 font-bold">•</span>
                        Deploy immediate inspection teams
                      </li>
                      <li className="flex gap-2 text-gray-700">
                        <span className="text-red-600 font-bold">•</span>
                        Allocate emergency response resources
                      </li>
                      <li className="flex gap-2 text-gray-700">
                        <span className="text-red-600 font-bold">•</span>
                        Issue public health/safety alert
                      </li>
                    </>
                  )}
                  {selectedZone.intensity >= 0.6 && selectedZone.intensity < 0.8 && (
                    <>
                      <li className="flex gap-2 text-gray-700">
                        <span className="text-orange-600 font-bold">•</span>
                        Schedule maintenance visit
                      </li>
                      <li className="flex gap-2 text-gray-700">
                        <span className="text-orange-600 font-bold">•</span>
                        Monitor complaint trend
                      </li>
                    </>
                  )}
                  {selectedZone.intensity < 0.6 && (
                    <>
                      <li className="flex gap-2 text-gray-700">
                        <span className="text-green-600 font-bold">•</span>
                        Regular maintenance schedule
                      </li>
                      <li className="flex gap-2 text-gray-700">
                        <span className="text-green-600 font-bold">•</span>
                        Community engagement programs
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <button
              onClick={() => setSelectedZone(null)}
              className="mt-6 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-6 rounded-lg transition-all"
            >
              Close Details
            </button>
          </div>
        )}

        {/* Integration Info */}
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-8 text-center">
          <p className="text-gray-700 text-lg">
            ✅ <span className="font-bold">Map Integration Active:</span> Interactive Leaflet map is now displaying all complaint zones with real-time intensity indicators. Click on zones to view detailed information.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthorityHeatmap;
