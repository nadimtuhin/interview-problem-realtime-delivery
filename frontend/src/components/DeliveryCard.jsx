import { useState } from 'react';
import './DeliveryCard.css';

function DeliveryCard({ delivery, onStatusUpdate }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'picked_up', label: 'Picked Up' },
    { value: 'in_transit', label: 'In Transit' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const handleStatusChange = (newStatus) => {
    if (newStatus !== delivery.status) {
      onStatusUpdate(delivery.id, newStatus);
    }
  };

  return (
    <div className="delivery-card">
      <div className="card-header">
        <h3>{delivery.customer_name}</h3>
        <span className={`status-badge status-${delivery.status}`}>
          {delivery.status.replace('_', ' ')}
        </span>
      </div>

      <div className="card-body">
        <div className="info-row">
          <strong>Address:</strong>
          <span>{delivery.address}</span>
        </div>
        <div className="info-row">
          <strong>Phone:</strong>
          <span>{delivery.phone}</span>
        </div>
        <div className="info-row">
          <strong>Location:</strong>
          <span>{delivery.lat.toFixed(4)}, {delivery.lng.toFixed(4)}</span>
        </div>
      </div>

      <div className="card-footer">
        <button
          className="btn-expand"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Hide' : 'Update Status'}
        </button>
      </div>

      {isExpanded && (
        <div className="status-selector">
          <label>Change Status:</label>
          <div className="status-buttons">
            {statusOptions.map((option) => (
              <button
                key={option.value}
                className={`status-btn ${delivery.status === option.value ? 'active' : ''}`}
                onClick={() => handleStatusChange(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default DeliveryCard;
