import '../styles/Summary.css';

export default function Summary({ cosmetics }) {
  const totalProducts = cosmetics.length;
  const totalStock = cosmetics.reduce((sum, item) => sum + item.stock, 0);
  const totalValue = cosmetics.reduce((sum, item) => sum + (item.price * item.stock), 0);

  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="summary-label">Total Produk</div>
        <div className="summary-value purple">{totalProducts}</div>
      </div>

      <div className="summary-card">
        <div className="summary-label">Total Stok</div>
        <div className="summary-value pink">{totalStock} unit</div>
      </div>

      <div className="summary-card">
        <div className="summary-label">Nilai Inventori</div>
        <div className="summary-value blue">
          Rp {totalValue.toLocaleString('id-ID')}
        </div>
      </div>
    </div>
  );
}