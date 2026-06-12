import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminAPI } from '../../api';

export const fetchDashboard = createAsyncThunk('admin/dashboard', async (_, { rejectWithValue }) => {
  try {
    const { data } = await adminAPI.getDashboard();
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch dashboard');
  }
});

export const fetchAnalytics = createAsyncThunk('admin/analytics', async (params, { rejectWithValue }) => {
  try {
    const { data } = await adminAPI.getAnalytics(params);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch analytics');
  }
});

export const fetchAdminOrders = createAsyncThunk('admin/orders', async (params, { rejectWithValue }) => {
  try {
    const { data } = await adminAPI.getOrders(params);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch orders');
  }
});

export const updateOrderStatus = createAsyncThunk('admin/updateOrder', async ({ id, data: updateData }, { rejectWithValue }) => {
  try {
    const { data } = await adminAPI.updateOrderStatus(id, updateData);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Failed to update order');
  }
});

const initialState = {
  stats: null,
  analytics: null,
  orders: [],
  totalOrders: 0,
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboard.pending, (state) => { state.loading = true; })
      .addCase(fetchDashboard.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.stats = payload.stats;
      })
      .addCase(fetchDashboard.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(fetchAnalytics.fulfilled, (state, { payload }) => {
        state.analytics = payload.analytics;
      })
      .addCase(fetchAdminOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchAdminOrders.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.orders = payload.orders;
        state.totalOrders = payload.total;
      })
      .addCase(fetchAdminOrders.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(updateOrderStatus.fulfilled, (state, { payload }) => {
        const index = state.orders.findIndex((o) => o._id === payload.order._id);
        if (index !== -1) state.orders[index] = payload.order;
      });
  },
});

export const { clearError } = adminSlice.actions;
export default adminSlice.reducer;
