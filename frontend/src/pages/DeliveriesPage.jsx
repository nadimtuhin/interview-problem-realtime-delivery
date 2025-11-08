import { useState, useEffect } from 'react';
import { deliveryApi } from '../services/api';
import DeliveryList from '../components/DeliveryList';
import CreateDeliveryForm from '../components/CreateDeliveryForm';
import './DeliveriesPage.css';

function DeliveriesPage() {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadDeliveries();
  }, []);

  // TODO: Set up Socket.IO listeners for real-time updates
  // Hint: Use useEffect to subscribe to socket events
  // Update the deliveries list when new events arrive

  const loadDeliveries = async () => {
    try {
      setLoading(true);
      const response = await deliveryApi.getAll();
      setDeliveries(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load deliveries');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDelivery = async (data) => {
    try {
      await deliveryApi.create(data);
      setShowForm(false);
      // Delivery list will update via socket event
    } catch (err) {
      console.error('Failed to create delivery:', err);
      alert('Failed to create delivery');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await deliveryApi.updateStatus(id, status);
      // Update will come via socket event
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update status');
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="page-title">All Deliveries</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'New Delivery'}
        </button>
      </div>

      {showForm && (
        <CreateDeliveryForm
          onSubmit={handleCreateDelivery}
          onCancel={() => setShowForm(false)}
        />
      )}

      <DeliveryList
        deliveries={deliveries}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  );
}

export default DeliveriesPage;
