import { useState } from 'react';
import { Plus, Package } from 'lucide-react';
import CosmeticsForm from './CosmeticsForm';
import CosmeticsTable from './CosmeticsTable';
import Summary from './Summary';
import '../styles/CosmeticsManager.css';

export default function CosmeticsManager() {
  const [cosmetics, setCosmetics] = useState([
    { id: 1, name: 'Lipstick Matte', brand: 'Maybelline', category: 'Makeup', price: 85000, stock: 25 },
    { id: 2, name: 'Foundation Cushion', brand: 'Wardah', category: 'Makeup', price: 120000, stock: 15 },
    { id: 3, name: 'Facial Wash', brand: 'Cetaphil', category: 'Skincare', price: 95000, stock: 30 },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: '',
    price: '',
    stock: ''
  });

  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.brand || !formData.category || !formData.price || !formData.stock) {
      alert('Semua field harus diisi!');
      return;
    }
    
    if (editId) {
      setCosmetics(cosmetics.map(item => 
        item.id === editId 
          ? { ...formData, id: editId, price: Number(formData.price), stock: Number(formData.stock) }
          : item
      ));
      setEditId(null);
    } else {
      const newCosmetic = {
        id: Date.now(),
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock)
      };
      setCosmetics([...cosmetics, newCosmetic]);
    }

    setFormData({ name: '', brand: '', category: '', price: '', stock: '' });
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      brand: item.brand,
      category: item.category,
      price: item.price,
      stock: item.stock
    });
    setEditId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      setCosmetics(cosmetics.filter(item => item.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', brand: '', category: '', price: '', stock: '' });
    setEditId(null);
    setShowForm(false);
  };

  return (
    <div className="cosmetics-manager">
      <div className="container">
        {/* Header */}
        <div className="header-card">
          <div className="header-content">
            <div className="header-title">
              <div className="icon-wrapper">
                <Package className="header-icon" />
              </div>
              <div>
                <h1>Manajemen Data Kosmetik</h1>
                <p>Kelola produk kosmetik Anda dengan mudah</p>
              </div>
            </div>
            <button onClick={() => setShowForm(!showForm)} className="btn-add">
              <Plus className="btn-icon" />
              Tambah Produk
            </button>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <CosmeticsForm
            formData={formData}
            editId={editId}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
            handleCancel={handleCancel}
          />
        )}

        {/* Table */}
        <CosmeticsTable
          cosmetics={cosmetics}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

        {/* Summary */}
        <Summary cosmetics={cosmetics} />
      </div>
    </div>
  );
}