import { useEffect, useState } from 'react';
import api from '../../api/api';
import CustomerForm from './CustomerForm';

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchCustomers = async () => {
    const res = await api.get('/customers');
    setCustomers(res.data.data || res.data);
  };

  useEffect(() => { fetchCustomers(); }, []);

  const handleEdit = (customer) => setEditing(customer);
  const handleDelete = async (id) => {
    if (confirm('Delete this customer?')) {
      await api.delete(`/customers/${id}`);
      fetchCustomers();
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Customers</h2>
      <CustomerForm
        fetchCustomers={fetchCustomers}
        editing={editing}
        setEditing={setEditing}
      />
      <ul className="space-y-2 mt-4">
        {customers.map((c) => (
          <li
            key={c._id}
            className="flex items-center justify-between bg-white shadow p-3 rounded"
          >
            <span>
              {c.name} ({c.email || '-'}) - {c.company || '-'}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(c)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(c._id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
