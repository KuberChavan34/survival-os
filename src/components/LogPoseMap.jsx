import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { findNearestHelpSite, HELP_SITES } from '../survivalLogic';

// Fix for default marker icon in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

let HelpIcon = L.divIcon({
  className: 'custom-help-icon',
  html: '<div style="background-color: #f4c242; width: 12px; height: 12px; border-radius: 50%; border: 2px solid #000;"></div>',
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

L.Marker.prototype.options.icon = DefaultIcon;

function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

const LogPoseMap = () => {
  const [position, setPosition] = useState([20.5937, 78.9629]); 
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [nearestSite, setNearestSite] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Satellite system not supported by this hardware.");
      setIsLoading(false);
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
        const nearest = findNearestHelpSite(latitude, longitude);
        setNearestSite(nearest);
        setIsLoading(false);
      },
      (err) => {
        setError(`Satellite Uplink Failed: ${err.message}`);
        setIsLoading(false);
      },
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return (
    <div className="map-view animate-fade-in">
      <div className="glass-panel">
        <h2 className="pirate-title">📡 SATELLITE UPLINK</h2>
        {error && <div className="error-alert">{error}</div>}
        {isLoading && <div className="loading-status">Acquiring NavIC Lock...</div>}
        
        <div id="map" style={{ height: '300px', width: '100%', marginBottom: '1rem' }}>
          <MapContainer center={position} zoom={11} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <ChangeView center={position} />
            <Marker position={position}>
              <Popup>
                <strong>YOU ARE HERE</strong><br />
                {position[0].toFixed(4)}, {position[1].toFixed(4)}
              </Popup>
            </Marker>
            
            {HELP_SITES.map(site => (
              <Marker key={site.id} position={[site.lat, site.lng]} icon={HelpIcon}>
                <Popup>
                  <strong>{site.name}</strong><br />
                  {site.desc}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {nearestSite && (
          <div className="directions-panel glass-panel">
            <div className="direction-header">
              <h3>NEAREST HELP SITE</h3>
              <span className="dist-tag">{nearestSite.distance.toFixed(1)} km</span>
            </div>
            <h4>{nearestSite.name}</h4>
            <div className="compass-ui">
              <div className="compass-arrow" style={{ transform: `rotate(${nearestSite.bearing}deg)` }}>⬆️</div>
              <p>Heading: <strong>{nearestSite.bearing.toFixed(0)}°</strong></p>
            </div>
            <p className="site-desc">{nearestSite.desc}</p>
          </div>
        )}

        <div className="map-info">
          <p>Uplink Source: <strong>ISRO NavIC / IRNSS</strong></p>
          <p className="small-text">Real-time tracking active. Do not obstruct antenna.</p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .map-view { padding-bottom: 2rem; }
        .error-alert {
          background: rgba(211, 47, 47, 0.2);
          border: 1px solid var(--color-strawhat-red);
          color: #ffcdd2; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;
        }
        .loading-status {
          text-align: center; padding: 1rem; color: var(--color-pirate-gold);
          font-style: italic; animation: pulse 2s infinite;
        }
        @keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
        
        .directions-panel {
          background: rgba(0,0,0,0.4);
          border-left: 4px solid var(--color-pirate-gold);
          padding: 1rem; margin-top: 1rem;
        }
        .direction-header {
          display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;
        }
        .direction-header h3 { font-family: 'Bebas Neue', cursive; font-size: 1.2rem; color: var(--color-pirate-gold); }
        .dist-tag { background: #4caf50; color: white; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px; font-weight: bold; }
        .compass-ui {
          display: flex; align-items: center; gap: 1rem; margin: 1rem 0;
        }
        .compass-arrow { font-size: 2rem; transition: transform 0.5s ease; }
        .site-desc { font-size: 0.8rem; opacity: 0.8; font-style: italic; }
        
        .map-info { margin-top: 1rem; text-align: center; }
        .small-text { font-size: 0.75rem; opacity: 0.6; margin-top: 0.5rem; }
      `}} />
    </div>
  );
};

export default LogPoseMap;
