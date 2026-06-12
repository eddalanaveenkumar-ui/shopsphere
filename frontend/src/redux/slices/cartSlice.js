import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cartAPI } from '../../api';

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.get();
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch cart');
  }
});

export const addToCart = createAsyncThunk('cart/addToCart', async (item, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.add(item);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to add to cart');
  }
});

export const updateCartItem = createAsyncThunk('cart/updateItem', async ({ itemId, quantity }, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.updateItem(itemId, { quantity });
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to update cart');
  }
});

export const removeFromCart = createAsyncThunk('cart/removeItem', async (itemId, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.removeItem(itemId);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to remove from cart');
  }
});

export const clearCart = createAsyncThunk('cart/clearCart', async (_, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.clear();
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to clear cart');
  }
});

export const applyCoupon = createAsyncThunk('cart/applyCoupon', async (code, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.applyCoupon(code);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Invalid coupon');
  }
});

const initialState = {
  cart: { items: [], totalPrice: 0, totalItems: 0, coupon: { code: '', discount: 0 } },
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearError: (state) => { state.error = null; },
    removeCoupon: (state) => {
      state.cart.coupon = { code: '', discount: 0 };
      state.cart.totalPrice = state.cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => { state.loading = true; })
      .addCase(fetchCart.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cart = payload.cart;
      })
      .addCase(fetchCart.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(addToCart.fulfilled, (state, { payload }) => {
        state.cart = payload.cart;
      })
      .addCase(addToCart.rejected, (state, { payload }) => {
        state.error = payload;
      })
      .addCase(updateCartItem.fulfilled, (state, { payload }) => {
        state.cart = payload.cart;
      })
      .addCase(removeFromCart.fulfilled, (state, { payload }) => {
        state.cart = payload.cart;
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.cart = { items: [], totalPrice: 0, totalItems: 0, coupon: { code: '', discount: 0 } };
      })
      .addCase(applyCoupon.fulfilled, (state, { payload }) => {
        state.cart = payload.cart;
      })
      .addCase(applyCoupon.rejected, (state, { payload }) => {
        state.error = payload;
      });
  },
});

export const { clearError, removeCoupon } = cartSlice.actions;
export default cartSlice.reducer;
