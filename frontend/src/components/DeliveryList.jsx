import DeliveryCard from './DeliveryCard';
import './DeliveryList.css';

function DeliveryList({ deliveries, onStatusUpdate }) {
  if (!deliveries || deliveries.length === 0) {
    return (
      <div className="empty-state">
        <p>No deliveries found. Create your first delivery!</p>
      </div>
    );
  }

  return (
    <div className="delivery-list">
      {deliveries.map((delivery) => (
        <DeliveryCard
          key={delivery.id}
          delivery={delivery}
          onStatusUpdate={onStatusUpdate}
        />
      ))}
    </div>
  );
}

export default DeliveryList;
