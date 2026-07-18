import React, { useEffect, useState } from 'react';
import api from '../services/api';

const emptyCustomer = { name: '', phone: '', address: '' };

function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(emptyCustomer);
  const [editingId, setEditingId] = useState(null);

  const fetchCustomers = () => api.get('/customers').then((res) => setCustomers(res.data));

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const request = editingId
      ? api.put(`/customers/${editingId}`, form)
      : api.post('/customers', form);

    request.then(() => {
      setForm(emptyCustomer);
      setEditingId(null);
      fetchCustomers();
    });
  };

  const handleEdit = (customer) => {
    setEditingId(customer.id);
    setForm({ name: customer.name, phone: customer.phone, address: customer.address });
  };

  const handleDelete = (id) => {
    api.delete(`/customers/${id}`).then(() => fetchCustomers());
  };

  return (
    <div>
      <h1>Customers</h1>
      <form onSubmit={handleSubmit} className="form-card">
        <h3>{editingId ? 'Edit Customer' : 'Add Customer'}</h3>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.phone}</td>
              <td>{customer.address}</td>
              <td>
                <button onClick={() => handleEdit(customer)}>Edit</button>
                <button onClick={() => handleDelete(customer.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomersPage;
