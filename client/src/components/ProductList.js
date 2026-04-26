function ProductList({ items }) {
  if (items.length === 0) return <p>No Products Found</p>;

  return (
    <div className="product-grid">
      {items.map((item) => (
        <div key={item.id} className="card">
          <img
            src={`https://picsum.photos/200?random=${item.id}`}
            alt={item.name}
            className="card-img"
          />

          <h3 className="card-title">{item.name}</h3>
          <p className="card-price">₹{item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;