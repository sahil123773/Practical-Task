import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from "axios"
const initialState = {
    products: [],
    status: "idle",
    error: null
}

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async () => {
        const response = await axios.get("https://dummyjson.com/products")
        return response.data
    }
)
const productslice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.status = "loading"
        })
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = "succeeded"
            state.products = action.payload.products
        })
        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.status = "failed"
            state.error = action.error.message 
        })

     }


});
export default productslice.reducer