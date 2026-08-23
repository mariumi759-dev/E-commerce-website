function ProductCard({
  product,
  addToCart,
  favorites,
  toggleFavorite
}) {
  const isFavorite = favorites.includes(product.id);

  return (
    <div className="product-card">

      <div className="product-image">

        <img
          src={product.image}
          alt={product.name}
        />

        <button
          className="favorite"
          onClick={() => toggleFavorite(product.id)}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>

      </div>

      <div className="product-info">

        <small>{product.category}</small>

        <h3>{product.name}</h3>

        <div className="rating">
          ⭐⭐⭐⭐⭐
        </div>

        <div className="product-bottom">

          <strong>
            Rs. {product.price.toLocaleString()}
          </strong>

          <button
            onClick={() => addToCart(product)}
          >
            Add +
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;