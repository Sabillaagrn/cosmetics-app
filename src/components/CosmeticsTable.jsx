import { Edit2, Trash2 } from 'lucide-react';
import '../styles/CosmeticsTable.css';

export default function CosmeticsTable({ cosmetics, handleEdit, handleDelete }) {
  return (
    <div className="table-card">
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nama Produk</th>
              <th>Brand</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {cosmetics.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  Belum ada data produk. Klik tombol "Tambah Produk" untuk menambahkan.
                </td>
              </tr>
            ) : (
              cosmetics.map((item, index) => (
                <tr key={item.id} className={index % 2 === 0 ? 'row-even' : 'row-odd'}>
                  <td className="td-name">{item.name}</td>
                  <td className="td-brand">{item.brand}</td>
                  <td>
                    <span className="badge-category">{item.category}</span>
                  </td>
                  <td className="td-price">
                    Rp {item.price.toLocaleString('id-ID')}
                  </td>
                  <td>
                    <span className={`badge-stock ${
                      item.stock > 20 ? 'stock-high' : 
                      item.stock > 10 ? 'stock-medium' : 
                      'stock-low'
                    }`}>
                      {item.stock} unit
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(item)}
                        className="btn-edit"
                        title="Edit"
                      >
                        <Edit2 className="btn-icon-sm" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="btn-delete"
                        title="Hapus"
                      >
                        <Trash2 className="btn-icon-sm" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}