import '../styles/CosmeticsForm.css';

export default function CosmeticsForm({ formData, editId, handleInputChange, handleSubmit, handleCancel }) {
  return (
    <div className="form-card">
      <h2 className="form-title">
        {editId ? 'Edit Produk' : 'Tambah Produk Baru'}
      </h2>
      
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Nama Produk</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Masukkan nama produk"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Brand</label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Masukkan nama brand"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Kategori</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            className="form-input"
          >
            <option value="">Pilih Kategori</option>
            <option value="Makeup">Makeup</option>
            <option value="Skincare">Skincare</option>
            <option value="Haircare">Haircare</option>
            <option value="Bodycare">Bodycare</option>
            <option value="Fragrance">Fragrance</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Harga (Rp)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            className="form-input"
            placeholder="0"
            min="0"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Stok</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleInputChange}
            className="form-input"
            placeholder="0"
            min="0"
          />
        </div>
      </div>

      <div className="form-actions">
        <button onClick={handleSubmit} className="btn-submit">
          {editId ? 'Update Produk' : 'Simpan Produk'}
        </button>
        <button onClick={handleCancel} className="btn-cancel">
          Batal
        </button>
      </div>
    </div>
  );
}