import ProductCard from "./ProductCard";

function ProductList({
  products,
  addToCart,
  favorites,
  toggleFavorite,
  category,
  setCategory
}) {
  const categories = [
    "All",
    "Clothing",
    "Shoes",
    "Bags",
    "Electronics",
    "Accessories"
  ];

  return (
    <section id="products" className="products-section">

      <div className="section-heading">

        <div>
          <p>OUR PRODUCTS</p>
          <h2>Featured Products</h2>
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </div>

      <div className="category-buttons">

        {categories.map((item) => (
          <button
            key={item}
            className={
              category === item ? "active" : ""
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}

      </div>

      <div className="products-grid">

        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ))
        ) : (
          <div className="no-products">
            <h2>No products found 😔</h2>
            <p>Try another search.</p>
          </div>
        )}

      </div>

    </section>
  );
}

export default ProductList;