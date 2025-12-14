import { useState } from 'react';
import { useSweets } from '../../hooks/useSweets';
import { sweetsApi } from '../../api/sweets';
import { SweetFormData } from '../../types';

export const AdminDashboard = () => {
  const { sweets, refetch } = useSweets();
  const [formData, setFormData] = useState<SweetFormData>({
    name: '',
    category: '',
    price: 0,
    quantity: 0,
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await sweetsApi.update(editingId, formData);
        setEditingId(null);
      } else {
        await sweetsApi.create(formData);
      }
      setFormData({ name: '', category: '', price: 0, quantity: 0 });
      refetch();
    } catch (error) {
      alert('Operation failed');
    }
  };

  const handleEdit = (sweet: any) => {
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price,
      quantity: sweet.quantity,
    });
    setEditingId(sweet.id);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Delete this sweet?')) {
      await sweetsApi.delete(id);
      refetch();
    }
  };

  const handleRestock = async (id: number) => {
    const quantity = prompt('Restock quantity:');
    if (quantity) {
      await sweetsApi.restock(id, parseInt(quantity));
      refetch();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">{editingId ? 'Edit' : 'Add'} Sweet</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="px-4 py-2 border rounded-lg"
            required
          />
          <input
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="px-4 py-2 border rounded-lg"
            required
          />
          <input
            type="number"
            step="0.01"
            placeholder="Price"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
            className="px-4 py-2 border rounded-lg"
            required
          />
          <input
            type="number"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
            className="px-4 py-2 border rounded-lg"
            required
          />
          <button
            type="submit"
            className="col-span-2 bg-sweet-purple text-white py-2 rounded-lg hover:bg-purple-400"
          >
            {editingId ? 'Update' : 'Create'} Sweet
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Quantity</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sweets.map((sweet) => (
              <tr key={sweet.id} className="border-t">
                <td className="px-4 py-3">{sweet.name}</td>
                <td className="px-4 py-3">{sweet.category}</td>
                <td className="px-4 py-3">${sweet.price}</td>
                <td className="px-4 py-3">{sweet.quantity}</td>
                <td className="px-4 py-3 space-x-2">
                  <button
                    onClick={() => handleEdit(sweet)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleRestock(sweet.id)}
                    className="text-green-600 hover:underline"
                  >
                    Restock
                  </button>
                  <button
                    onClick={() => handleDelete(sweet.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
