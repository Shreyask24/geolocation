import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

const defaultIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const selectedIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

function FlyToSelected({ projects, selectedId }) {
  const map = useMap();

  useEffect(() => {
    if (!selectedId) return;

    const selected = projects.find((p) => p.id === selectedId);
    if (!selected) return;

    map.flyTo([selected.latitude, selected.longitude], 8, {
      duration: 0.8,
    });
  }, [selectedId, projects, map]);

  return null;
}

export default function MapView({ projects, selectedId, onSelect }) {
  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{ height: "100%", width: "100%" }}
    >
      <FlyToSelected projects={projects} selectedId={selectedId} />

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      {projects.map((p) => (
        <Marker
          key={p.id}
          position={[p.latitude, p.longitude]}
          icon={p.id === selectedId ? selectedIcon : defaultIcon}
          eventHandlers={{
            click: () => onSelect(p.id),
          }}
        >
          <Popup>
            <strong>{p.projectName}</strong>
            <br />
            Status: {p.status}
            <br />
            Updated: {new Date(p.lastUpdated).toLocaleDateString()}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
