import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { wishlistAPI } from '../../api';

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await wishlistAPI.get();
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch wishlist');
  }
});

export const addToWishlistAsync = createAsyncThunk('wishlist/add', async (productId, { rejectWithValue }) => {
  try {
    const { data } = await wishlistAPI.add(productId);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to add to wishlist');
  }
});

export const removeFromWishlistAsync = createAsyncThunk('wishlist/remove', async (productId, { rejectWithValue }) => {
  try {
    const { data } = await wishlistAPI.remove(productId);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to remove from wishlist');
  }
});

const initialState = {
  wishlist: { products: [] },
  loading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => { state.loading = true; })
      .addCase(fetchWishlist.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.wishlist = payload.wishlist;
      })
      .addCase(fetchWishlist.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(addToWishlistAsync.fulfilled, (state, { payload }) => {
        state.wishlist = payload.wishlist;
      })
      .addCase(removeFromWishlistAsync.fulfilled, (state, { payload }) => {
        state.wishlist = payload.wishlist;
      });
  },
});

export const { clearError } = wishlistSlice.actions;
export default wishlistSlice.reducer;
