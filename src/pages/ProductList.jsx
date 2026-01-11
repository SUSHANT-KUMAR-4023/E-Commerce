import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/productSlice'
import ProductCard from '../components/ProductCard'
import { Link } from 'react-router-dom'

export default function ProductList() {
  const dispatch = useDispatch()
  const { products, loading } = useSelector(state => state.product)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  if (loading) return <p>Loading...</p>

  return (
  <div className="container">
    <h2>Products</h2>

    <div className="product-grid">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  </div>
)
}
