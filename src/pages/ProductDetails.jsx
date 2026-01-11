import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductById } from '../redux/productSlice'
import { useParams } from 'react-router-dom'
import { addToCart } from '../redux/cartSlice'

export default function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selectedProduct } = useSelector(state => state.product)

  useEffect(() => {
    dispatch(fetchProductById(id))
  }, [dispatch, id])

  if (!selectedProduct) return <p>Loading...</p>

  return (
    <div className="card">
      <h2>{selectedProduct.title}</h2>
      <p>{selectedProduct.description}</p>
      <p className="price">₹ {selectedProduct.price}</p>

      <button  className="btn btn-primary"  onClick={() => dispatch(addToCart(selectedProduct))}>
        Add to Cart
      </button>
    </div>
  )
}
