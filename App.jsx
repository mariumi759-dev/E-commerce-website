import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

import productsData from "./data/products";

import "./App.css";

function App() {

  const [products] = useState(productsData);

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart
      ? JSON.parse(savedCart)
      : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites =
      localStorage.getItem("favorites");

    return savedFavorites
      ? JSON.parse(savedFavorites)
      : [];
  });

  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState("All");

  const [showCart, setShowCart] =
    useState(false);

  const [darkMode, setDarkMode] =
    useState(false);

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1
              }
            : item
        )
      );

    } else {

      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ]);

    }
  };

  const toggleFavorite = (id) => {

    if (favorites.includes(id)) {

      setFavorites(
        favorites.filter(
          (favorite) => favorite !== id
        )
      );

    } else {

      setFavorites([
        ...favorites,
        id
      ]);

    }
  };

  const filteredProducts = products.filter(
    (product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <Navbar
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        setShowCart={setShowCart}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Hero />

      <ProductList
        products={filteredProducts}
        addToCart={addToCart}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        category={category}
        setCategory={setCategory}
      />

      <Cart
        cart={cart}
        setCart={setCart}
        showCart={showCart}
        setShowCart={setShowCart}
      />

      <Footer />

    </div>
  );
}

export default App;