import { useDispatch } from 'react-redux'
import { clearCart } from '../redux/cartSlice'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const placeOrder = () => {
    dispatch(clearCart())
    alert('Order placed successfully!')
    navigate('/')
  }

 return (
  <div className="container">
    <div className="checkout-card">
      <h2>Checkout</h2>

      <p className="checkout-text">
        Please confirm your order to complete the purchase.
      </p>

      <button
        className="btn btn-primary checkout-btn"
        onClick={placeOrder}
      >
        Place Order
      </button>
    </div>
  </div>
)
}