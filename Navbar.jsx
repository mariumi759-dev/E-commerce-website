function Navbar({
  cartCount,
  search,
  setSearch,
  setShowCart,
  darkMode,
  setDarkMode
}) {
  return (
    <nav className="navbar">

      <div className="logo">
        Shop<span>Ease</span>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span>🔍</span>
      </div>

      <div className="nav-actions">

        <button
          className="icon-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        <button
          className="cart-btn"
          onClick={() => setShowCart(true)}
        >
          🛒
          <span>{cartCount}</span>
        </button>

      </div>

    </nav>
  );
}

export default Navbar;