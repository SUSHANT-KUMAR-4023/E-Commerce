import { useDispatch, useSelector } from 'react-redux'
import {
  addToCart,
  increaseQty,
  decreaseQty,
} from '../redux/cartSlice'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()

  const cartItem = useSelector(state =>
    state.cart.items.find(item => item.id === product.id)
  )

return (
  <div className="card">
    <h4>{product.title}</h4>
    <p className="price">₹ {product.price}</p>

    <div className="card-footer">
      {!cartItem ? (
        <button
          className="btn btn-primary"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </button>
      ) : (
        <div className="qty-controls">
          <button
            className="qty-btn"
            onClick={() => dispatch(decreaseQty(product.id))}
          >
            −
          </button>

          <span className="qty-number">{cartItem.qty}</span>

          <button
            className="qty-btn"
            onClick={() => dispatch(increaseQty(product.id))}
          >
            +
          </button>
        </div>
      )}

      <Link className="btn-link" to={`/product/${product.id}`}>
        View
      </Link>
    </div>
  </div>
)
}