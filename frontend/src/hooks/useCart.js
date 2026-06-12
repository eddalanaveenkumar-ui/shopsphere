import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCart } from '../redux/slices/cartSlice';

export const useCart = () => {
  const dispatch = useDispatch();
  const { cart, loading } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCart());
    }
  }, [dispatch, isAuthenticated]);

  return {
    cart: cart || { items: [], totalPrice: 0, totalItems: 0 },
    items: cart?.items || [],
    totalPrice: cart?.totalPrice || 0,
    totalItems: cart?.totalItems || 0,
    coupon: cart?.coupon || { code: '', discount: 0 },
    loading,
  };
};
