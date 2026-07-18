import React, { useEffect, useState } from 'react';
import api from '../services/api';

const emptyMedicine = {
  name: '',
  category: '',
  manufacturer: '',
  price: '',
  quantity: '',
  expiryDate: '',
};

function MedicinesPage() {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState(emptyMedicine);
  const [editingId, setEditingId] = useState(null);

  const fetchMedicines = () => api.get('/medicines').then((res) => setMedicines(res.data));

  useEffect(() => {
    fetchMedicines();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), quantity: Number(form.quantity) };
    const request = editingId
      ? api.put(`/medicines/${editingId}`, payload)
      : api.post('/medicines', payload);

    request.then(() => {
      setForm(emptyMedicine);
      setEditingId(null);
      fetchMedicines();
    });
  };

  const handleEdit = (medicine) => {
    setEditingId(medicine.id);
    setForm({
      name: medicine.name,
      category: medicine.category,
      manufacturer: medicine.manufacturer,
      price: medicine.price,
      quantity: medicine.quantity,
      expiryDate: medicine.expiryDate,
    });
  };

  const handleDelete = (id) => {
    api.delete(`/medicines/${id}`).then(() => fetchMedicines());
  };

  return (
    <div>
      <h1>Medicines</h1>
      <form onSubmit={handleSubmit} className="form-card">
        <h3>{editingId ? 'Edit Medicine' : 'Add Medicine'}</h3>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <input name="manufacturer" placeholder="Manufacturer" value={form.manufacturer} onChange={handleChange} required />
        <input name="price" type="number" step="0.01" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={handleChange} required />
        <input name="expiryDate" type="date" value={form.expiryDate} onChange={handleChange} required />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Manufacturer</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Expiry Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((medicine) => (
            <tr key={medicine.id} className={medicine.quantity < 10 ? 'low-stock' : ''}>
              <td>{medicine.name}</td>
              <td>{medicine.category}</td>
              <td>{medicine.manufacturer}</td>
              <td>{medicine.price}</td>
              <td>{medicine.quantity}</td>
              <td>{medicine.expiryDate}</td>
              <td>
                <button onClick={() => handleEdit(medicine)}>Edit</button>
                <button onClick={() => handleDelete(medicine.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MedicinesPage;
