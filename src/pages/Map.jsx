import React, { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapPage(){
  useEffect(()=>{
    // initialize map
    const map = L.map('map').setView([13.736717,100.523186], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    // sample markers (Central World, Siam Paragon, MBK)
    const markers = [
      { name: 'Central World', lat:13.7466, lng:100.5390 },
      { name: 'Siam Paragon', lat:13.7460, lng:100.5345 },
      { name: 'MBK Center', lat:13.7469, lng:100.5291 }
    ];

    markers.forEach(m=>{
      L.marker([m.lat, m.lng]).addTo(map).bindPopup(`<b>${m.name}</b><br/>EV Charger`);
    });

    return ()=> {
      map.remove();
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl mb-4">Map - สถานีชาร์จ</h2>
      <div id="map" className="rounded shadow" />
      <p className="mt-3 text-sm text-gray-600">ตัวอย่างใช้ Leaflet + OpenStreetMap</p>
    </div>
  )
}
