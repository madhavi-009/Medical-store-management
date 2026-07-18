import React, { useEffect, useState } from 'react';
import api from '../services/api';

const emptySale = { medicineId: '', customerId: '', quantitySold: '', totalPrice: '' };

function SalesPage() {
  const [sales, setSales] = useState([]);
  const [form, setForm] = useState(emptySale);
  const [editingId, setEditingId] = useState(null);

  const fetchSales = () => api.get('/sales').then((res) => setSales(res.data));

  useEffect(() => {
    fetchSales();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      medicineId: Number(form.medicineId),
      customerId: Number(form.customerId),
      quantitySold: Number(form.quantitySold),
      totalPrice: Number(form.totalPrice),
    };
    const request = editingId
      ? api.put(`/sales/${editingId}`, payload)
      : api.post('/sales', payload);

    request.then(() => {
      setForm(emptySale);
      setEditingId(null);
      fetchSales();
    });
  };

  const handleEdit = (sale) => {
    setEditingId(sale.id);
    setForm({
      medicineId: sale.medicineId,
      customerId: sale.customerId,
      quantitySold: sale.quantitySold,
      totalPrice: sale.totalPrice,
    });
  };

  const handleDelete = (id) => {
    api.delete(`/sales/${id}`).then(() => fetchSales());
  };

  return (
    <div>
      <h1>Sales</h1>
      <form onSubmit={handleSubmit} className="form-card">
        <h3>{editingId ? 'Edit Sale' : 'Add Sale'}</h3>
        <input name="medicineId" type="number" placeholder="Medicine ID" value={form.medicineId} onChange={handleChange} required />
        <input name="customerId" type="number" placeholder="Customer ID" value={form.customerId} onChange={handleChange} required />
        <input name="quantitySold" type="number" placeholder="Quantity Sold" value={form.quantitySold} onChange={handleChange} required />
        <input name="totalPrice" type="number" step="0.01" placeholder="Total Price" value={form.totalPrice} onChange={handleChange} required />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Medicine ID</th>
            <th>Customer ID</th>
            <th>Quantity Sold</th>
            <th>Total Price</th>
            <th>Sale Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale.id}>
              <td>{sale.id}</td>
              <td>{sale.medicineId}</td>
              <td>{sale.customerId}</td>
              <td>{sale.quantitySold}</td>
              <td>{sale.totalPrice}</td>
              <td>{sale.saleDate}</td>
              <td>
                <button onClick={() => handleEdit(sale)}>Edit</button>
                <button onClick={() => handleDelete(sale.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SalesPage;
