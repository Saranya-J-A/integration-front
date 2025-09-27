import { useState, useEffect } from 'react';
import api from '../../api/api';

export default function CustomerForm({ fetchCustomers, editing, setEditing }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', notes: '' });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (editing) {
      await api.put(`/customers/${editing._id}`, form);
      setEditing(null);
    } else {
      await api.post('/customers', form);
    }
    setForm({ name: '', email: '', phone: '', company: '', notes: '' });
    fetchCustomers();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
      <input name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
      <button type="submit">{editing ? 'Update' : 'Add'} Customer</button>
      {editing && <button type="button" onClick={() => setEditing(null)}>Cancel</button>}
    </form>
  );
}
