import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapHeatmap = ({ selectedCategory = 'All' }) => {
  const heatmapData = [
    { lat: 28.6139, lng: 77.2090, intensity: 0.9, complaints: 45, type: 'Road Maintenance', city: 'New Delhi' },
    { lat: 28.5244, lng: 77.1855, intensity: 0.7, complaints: 28, type: 'Waste Management', city: 'South Delhi' },
    { lat: 28.6328, lng: 77.2197, intensity: 0.85, complaints: 38, type: 'Street Lighting', city: 'North Delhi' },
    { lat: 28.5355, lng: 77.3910, intensity: 0.6, complaints: 15, type: 'Water Supply', city: 'East Delhi' },
    { lat: 28.4595, lng: 77.0266, intensity: 0.4, complaints: 8, type: 'Park Maintenance', city: 'West Delhi' },
  ];

  const filteredData = selectedCategory === 'All'
    ? heatmapData
    : heatmapData.filter(zone => zone.type === selectedCategory);

  const getColor = (intensity) => {
    if (intensity >= 0.8) return '#dc2626'; // Red
    if (intensity >= 0.6) return '#f97316'; // Orange
    if (intensity >= 0.4) return '#eab308'; // Yellow
    return '#22c55e'; // Green
  };

  return (
    <div style={{ height: '500px', width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
      <MapContainer
        center={[28.6139, 77.2090]}
        zoom={11}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {filteredData.map((zone, idx) => (
          <CircleMarker
            key={idx}
            center={[zone.lat, zone.lng]}
            radius={zone.intensity * 30}
            pathOptions={{
              color: getColor(zone.intensity),
              weight: 2,
              opacity: 0.8,
              fill: true,
              fillColor: getColor(zone.intensity),
              fillOpacity: 0.6,
            }}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-bold">{zone.type}</p>
                <p className="text-gray-600">{zone.city}</p>
                <p className="mt-1"><strong>Complaints:</strong> {zone.complaints}</p>
                <p><strong>Density:</strong> {(zone.intensity * 100).toFixed(0)}%</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapHeatmap;
