import { useSelector, useDispatch } from 'react-redux'
import { increaseQty, decreaseQty } from '../redux/cartSlice'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { items } = useSelector(state => state.cart)
  const dispatch = useDispatch()

  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  return (
    <div className="container">
      <h2>Your Cart</h2>

      {items.length === 0 && <p>Your cart is empty.</p>}

      {items.map(item => (
        <div className="card cart-item" key={item.id}>
          <div className="cart-info">
            <strong className="cart-title">{item.title}</strong>

            <p className="cart-price">₹ {item.price}</p>

            <div className="qty-controls">
              <button
                className="qty-btn"
                onClick={() => dispatch(decreaseQty(item.id))}
              >
                −
              </button>

              <span className="qty-number">{item.qty}</span>

              <button
                className="qty-btn"
                onClick={() => dispatch(increaseQty(item.id))}
              >
                +
              </button>
            </div>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <div className="checkout-section">
          <div className="cart-total">Total: ₹ {total}</div>

          <Link to="/checkout" className="btn btn-primary checkout-btn">
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  )
}
