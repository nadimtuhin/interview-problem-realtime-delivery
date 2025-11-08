import { useState } from 'react';
import './CreateDeliveryForm.css';

function CreateDeliveryForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    customer_name: '',
    address: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.customer_name || !formData.address || !formData.phone) {
      alert('Please fill in all fields');
      return;
    }

    onSubmit(formData);
    setFormData({ customer_name: '', address: '', phone: '' });
  };

  return (
    <div className="form-container">
      <h3>Create New Delivery</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="customer_name">Customer Name</label>
          <input
            type="text"
            id="customer_name"
            name="customer_name"
            value={formData.customer_name}
            onChange={handleChange}
            placeholder="Enter customer name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="address">Delivery Address</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter delivery address"
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+880 1XXX-XXXXXX"
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Create Delivery
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateDeliveryForm;
