import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchProductsAPI, fetchProductByIdAPI } from '../services/productService'

export const fetchProducts = createAsyncThunk(
  'product/fetchProducts',
  async () => await fetchProductsAPI()
)

export const fetchProductById = createAsyncThunk(
  'product/fetchProductById',
  async (id) => await fetchProductByIdAPI(id)
)

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: [],
    selectedProduct: null,
    loading: false,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.loading = true
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedProduct = action.payload
      })
  },
})

export default productSlice.reducer
