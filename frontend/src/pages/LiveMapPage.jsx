import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { deliveryApi } from '../services/api';
import './LiveMapPage.css';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in react-leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function LiveMapPage() {
  const [deliveries, setDeliveries] = useState([]);
  const [selectedDelivery, setSelectedDelivery] = useState(null);

  useEffect(() => {
    loadDeliveries();
  }, []);

  // TODO: Set up Socket.IO listeners for real-time location updates
  // Hint: Listen for 'delivery:locationUpdated' event
  // Update the deliveries array when a delivery's location changes

  const loadDeliveries = async () => {
    try {
      const response = await deliveryApi.getAll();
      setDeliveries(response.data);
    } catch (err) {
      console.error('Failed to load deliveries:', err);
    }
  };

  const getMarkerColor = (status) => {
    const colors = {
      pending: 'gray',
      picked_up: 'blue',
      in_transit: 'orange',
      delivered: 'green',
      cancelled: 'red'
    };
    return colors[status] || 'gray';
  };

  // Default center: Dhaka, Bangladesh
  const center = [23.8103, 90.4125];

  return (
    <div className="container">
      <h2 className="page-title">Live Delivery Map</h2>

      <div className="map-container">
        <MapContainer
          center={center}
          zoom={13}
          style={{ height: '600px', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {deliveries.map((delivery) => (
            <Marker
              key={delivery.id}
              position={[delivery.lat, delivery.lng]}
              eventHandlers={{
                click: () => setSelectedDelivery(delivery)
              }}
            >
              <Popup>
                <div className="popup-content">
                  <h3>{delivery.customer_name}</h3>
                  <p><strong>Address:</strong> {delivery.address}</p>
                  <p><strong>Phone:</strong> {delivery.phone}</p>
                  <p>
                    <strong>Status:</strong>{' '}
                    <span className={`status-badge status-${delivery.status}`}>
                      {delivery.status}
                    </span>
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="legend">
        <h3>Status Legend</h3>
        <div className="legend-items">
          <span className="legend-item">
            <span className="legend-color" style={{ backgroundColor: 'gray' }}></span>
            Pending
          </span>
          <span className="legend-item">
            <span className="legend-color" style={{ backgroundColor: 'blue' }}></span>
            Picked Up
          </span>
          <span className="legend-item">
            <span className="legend-color" style={{ backgroundColor: 'orange' }}></span>
            In Transit
          </span>
          <span className="legend-item">
            <span className="legend-color" style={{ backgroundColor: 'green' }}></span>
            Delivered
          </span>
          <span className="legend-item">
            <span className="legend-color" style={{ backgroundColor: 'red' }}></span>
            Cancelled
          </span>
        </div>
      </div>
    </div>
  );
}

export default LiveMapPage;
