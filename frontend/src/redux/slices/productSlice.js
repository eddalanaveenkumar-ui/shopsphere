import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productAPI, categoryAPI } from '../../api';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (params, { rejectWithValue }) => {
  try {
    const { data } = await productAPI.getAll(params);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch products');
  }
});

export const fetchFeaturedProducts = createAsyncThunk('products/fetchFeatured', async (_, { rejectWithValue }) => {
  try {
    const { data } = await productAPI.getFeatured();
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch featured products');
  }
});

export const fetchProductById = createAsyncThunk('products/fetchProduct', async (id, { rejectWithValue }) => {
  try {
    const { data } = await productAPI.getById(id);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch product');
  }
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const { data } = await categoryAPI.getAll();
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch categories');
  }
});

const initialState = {
  products: [],
  product: null,
  featuredProducts: [],
  categories: [],
  relatedProducts: [],
  total: 0,
  totalPages: 1,
  currentPage: 1,
  loading: false,
  productLoading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProduct: (state) => {
      state.product = null;
      state.relatedProducts = [];
    },
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.products = payload.products;
        state.total = payload.total;
        state.totalPages = payload.totalPages;
        state.currentPage = payload.currentPage;
      })
      .addCase(fetchProducts.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(fetchFeaturedProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchFeaturedProducts.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.featuredProducts = payload.products;
      })
      .addCase(fetchFeaturedProducts.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(fetchProductById.pending, (state) => { state.productLoading = true; })
      .addCase(fetchProductById.fulfilled, (state, { payload }) => {
        state.productLoading = false;
        state.product = payload.product;
        state.relatedProducts = payload.relatedProducts || [];
      })
      .addCase(fetchProductById.rejected, (state, { payload }) => {
        state.productLoading = false;
        state.error = payload;
      })
      .addCase(fetchCategories.fulfilled, (state, { payload }) => {
        state.categories = payload.categories;
      });
  },
});

export const { clearProduct, clearError } = productSlice.actions;
export default productSlice.reducer;
