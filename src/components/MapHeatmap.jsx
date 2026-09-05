/**
 * MapHeatmap — uses vanilla Leaflet via useEffect, NOT react-leaflet.
 * This avoids all react-leaflet v5 API compatibility issues entirely.
 * Leaflet 1.9.x is stable and the vanilla API has no breaking changes.
 */
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// ── City → lat/lng lookup ──────────────────────────────────────────
const CITY_COORDS = {
  'new delhi':   [28.6139, 77.2090],
  'delhi':       [28.6139, 77.2090],
  'mg road':     [28.6100, 77.2090],
  'connaught':   [28.6329, 77.2195],
  'mumbai':      [19.0760, 72.8777],
  'bangalore':   [12.9716, 77.5946],
  'bengaluru':   [12.9716, 77.5946],
  'kolkata':     [22.5726, 88.3639],
  'calcutta':    [22.5726, 88.3639],
  'park street': [22.5513, 88.3540],
  'chennai':     [13.0827, 80.2707],
  'hyderabad':   [17.3850, 78.4867],
  'pune':        [18.5204, 73.8567],
  'ahmedabad':   [23.0225, 72.5714],
  'jaipur':      [26.9124, 75.7873],
  'lucknow':     [26.8467, 80.9462],
  'surat':       [21.1702, 72.8311],
  'patna':       [25.5941, 85.1376],
  'bhopal':      [23.2599, 77.4126],
  'indore':      [22.7196, 75.8577],
  'nagpur':      [21.1458, 79.0882],
  'chandigarh':  [30.7333, 76.7794],
};

const getCoordsForLocation = (location) => {
  const loc = (location || '').toLowerCase();
  for (const [keyword, coords] of Object.entries(CITY_COORDS)) {
    if (loc.includes(keyword)) {
      return [
        coords[0] + (Math.random() - 0.5) * 0.03,
        coords[1] + (Math.random() - 0.5) * 0.03,
      ];
    }
  }
  return [20.5937 + (Math.random() - 0.5) * 2, 78.9629 + (Math.random() - 0.5) * 2];
};

// ── Hardcoded background hotspot zones ────────────────────────────
const HOTSPOT_DATA = [
  { lat: 28.6139, lng: 77.2090, intensity: 0.90, complaints: 45, type: 'Road Maintenance',  city: 'New Delhi' },
  { lat: 28.5244, lng: 77.1855, intensity: 0.70, complaints: 28, type: 'Waste Management',  city: 'South Delhi' },
  { lat: 28.6328, lng: 77.2197, intensity: 0.85, complaints: 38, type: 'Street Lighting',   city: 'North Delhi' },
  { lat: 28.5355, lng: 77.3910, intensity: 0.60, complaints: 15, type: 'Water Supply',       city: 'East Delhi' },
  { lat: 28.4595, lng: 77.0266, intensity: 0.40, complaints: 8,  type: 'Park Maintenance',   city: 'West Delhi' },
];

const getHotspotColor = (intensity) => {
  if (intensity >= 0.8) return '#dc2626';
  if (intensity >= 0.6) return '#f97316';
  if (intensity >= 0.4) return '#eab308';
  return '#22c55e';
};

const STATUS_COLOR = {
  'resolved':    '#22c55e',
  'in-progress': '#3b82f6',
  'submitted':   '#f59e0b',
  'pending':     '#f59e0b',
};

// ── Component ──────────────────────────────────────────────────────
const MapHeatmap = ({ selectedCategory = 'All', complaints = [] }) => {
  const containerRef   = useRef(null);
  const mapRef         = useRef(null);   // Leaflet map instance
  const hotspotLayer   = useRef(null);   // L.LayerGroup for background rings
  const complaintLayer = useRef(null);   // L.LayerGroup for real pins

  // ── 1. Mount map once ──────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [28.6139, 77.2090],
      zoom: 11,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    hotspotLayer.current   = L.layerGroup().addTo(map);
    complaintLayer.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      hotspotLayer.current = null;
      complaintLayer.current = null;
    };
  }, []);

  // ── 2. Re-draw hotspot rings when category filter changes ──────
  useEffect(() => {
    if (!hotspotLayer.current) return;
    hotspotLayer.current.clearLayers();

    const zones = selectedCategory === 'All'
      ? HOTSPOT_DATA
      : HOTSPOT_DATA.filter((z) => z.type === selectedCategory);

    zones.forEach((zone) => {
      L.circle([zone.lat, zone.lng], {
        radius: zone.intensity * 3000,
        color: getHotspotColor(zone.intensity),
        weight: 1,
        opacity: 0.5,
        fillColor: getHotspotColor(zone.intensity),
        fillOpacity: 0.15,
      })
        .bindPopup(
          `<b style="font-size:13px">${zone.type}</b><br>` +
          `<span style="color:#6b7280;font-size:11px">${zone.city} — hotspot zone</span><br>` +
          `<b>Density:</b> ${(zone.intensity * 100).toFixed(0)}%`
        )
        .addTo(hotspotLayer.current);
    });
  }, [selectedCategory]);

  // ── 3. Re-draw complaint pins whenever the complaints array changes
  useEffect(() => {
    if (!complaintLayer.current) return;
    complaintLayer.current.clearLayers();

    complaints.forEach((complaint) => {
      const coords = getCoordsForLocation(complaint.location);
      const color  = STATUS_COLOR[complaint.status] || '#6b7280';

      L.circleMarker(coords, {
        radius: 10,
        color: '#ffffff',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.9,
      })
        .bindPopup(
          `<b style="font-size:13px">${complaint.id}</b><br>` +
          `<span style="color:#059669;font-weight:600">${complaint.type}</span><br>` +
          `<span style="font-size:11px;color:#4b5563">${complaint.description}</span><br>` +
          `<span style="font-size:11px;color:#9ca3af">📍 ${complaint.location}</span><br>` +
          `<span style="display:inline-block;margin-top:4px;padding:1px 8px;border-radius:9999px;` +
          `font-size:11px;font-weight:700;color:#fff;background:${color}">${complaint.status}</span>`
        )
        .addTo(complaintLayer.current);
    });
  }, [complaints]);

  return (
    <div
      ref={containerRef}
      style={{
        height: '500px',
        width: '100%',
        borderRadius: '12px',
        overflow: 'hidden',
        zIndex: 0,          // keep map below modal overlays
        position: 'relative',
      }}
    />
  );
};

export default MapHeatmap;
