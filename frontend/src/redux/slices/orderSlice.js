import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { orderAPI } from '../../api';

export const createOrder = createAsyncThunk('orders/create', async (orderData, { rejectWithValue }) => {
  try {
    const { data } = await orderAPI.create(orderData);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to create order');
  }
});

export const fetchOrders = createAsyncThunk('orders/fetch', async (params, { rejectWithValue }) => {
  try {
    const { data } = await orderAPI.getAll(params);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch orders');
  }
});

export const fetchOrderById = createAsyncThunk('orders/fetchById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await orderAPI.getById(id);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch order');
  }
});

export const cancelOrder = createAsyncThunk('orders/cancel', async ({ id, reason }, { rejectWithValue }) => {
  try {
    const { data } = await orderAPI.cancel(id, reason);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to cancel order');
  }
});

const initialState = {
  orders: [],
  order: null,
  recentOrder: null,
  total: 0,
  totalPages: 1,
  loading: false,
  creating: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearOrder: (state) => { state.order = null; },
    clearRecentOrder: (state) => { state.recentOrder = null; },
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => { state.creating = true; state.error = null; })
      .addCase(createOrder.fulfilled, (state, { payload }) => {
        state.creating = false;
        state.recentOrder = payload.order;
      })
      .addCase(createOrder.rejected, (state, { payload }) => {
        state.creating = false;
        state.error = payload;
      })
      .addCase(fetchOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchOrders.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.orders = payload.orders;
        state.total = payload.total;
        state.totalPages = payload.totalPages;
      })
      .addCase(fetchOrders.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(fetchOrderById.pending, (state) => { state.loading = true; })
      .addCase(fetchOrderById.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.order = payload.order;
      })
      .addCase(fetchOrderById.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(cancelOrder.fulfilled, (state, { payload }) => {
        state.order = payload.order;
      });
  },
});

export const { clearOrder, clearRecentOrder, clearError } = orderSlice.actions;
export default orderSlice.reducer;
