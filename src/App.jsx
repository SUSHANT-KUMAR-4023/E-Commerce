import { useSelector } from 'react-redux'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ProductList from './pages/ProductList'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'

export default function App() {
  const items = useSelector(state => state.cart.items)
  const cartCount = items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <BrowserRouter>
      <div className="header">
        <h2>E-Commerce</h2>

        <div className="nav-links">
          <Link to="/">Products</Link>

          <Link to="/cart" className="cart-link">
            Cart
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </Link>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  )
}
