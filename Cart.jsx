function Cart({
  cart,
  setCart,
  showCart,
  setShowCart
}) {

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  if (!showCart) return null;

  return (
    <div className="cart-overlay">

      <div className="cart">

        <div className="cart-header">

          <h2>Your Cart 🛒</h2>

          <button
            onClick={() => setShowCart(false)}
          >
            ✕
          </button>

        </div>

        {cart.length === 0 ? (

          <div className="empty-cart">
            <div>🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add some products to get started.</p>
          </div>

        ) : (

          <>
            <div className="cart-items">

              {cart.map((item) => (

                <div
                  className="cart-item"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-item-info">

                    <h3>{item.name}</h3>

                    <p>
                      Rs. {item.price.toLocaleString()}
                    </p>

                    <div className="quantity">

                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        −
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <button
                    className="remove"
                    onClick={() =>
                      removeItem(item.id)
                    }
                  >
                    🗑️
                  </button>

                </div>

              ))}

            </div>

            <div className="cart-footer">

              <div className="total">
                <span>Total</span>

                <strong>
                  Rs. {total.toLocaleString()}
                </strong>
              </div>

              <button
                className="checkout"
                onClick={() =>
                  alert(
                    "Checkout page coming soon!"
                  )
                }
              >
                Proceed to Checkout
              </button>

            </div>

          </>

        )}

      </div>

    </div>
  );
}

export default Cart;