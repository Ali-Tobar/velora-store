import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actGetOrders, resetOrderStatus } from "@store/orders/ordersSlice";
import type { TOrderProduct } from "@customTypes/order.types";

const useOrders = () => {
  const dispatch = useAppDispatch();
  const { orderList, loading, error } = useAppSelector(
    (state) => state.orders,
  );
  const [showModal, setShowModal] = useState(false);
  // Keep the selected order items available while the details modal is open.
  const [selectedProduct, setSelectedProduct] = useState<TOrderProduct[]>([]);

  useEffect(() => {
    const promise = dispatch(actGetOrders());

    return () => {
      // Stop the fetch and clear its status when leaving the orders page.
      promise.abort();
      dispatch(resetOrderStatus());
    };
  }, [dispatch]);

  // Keep the selected order's products open in the details modal.
  const viewDetailsHandler = (products: TOrderProduct[]) => {
    setSelectedProduct(products);
    setShowModal(true);
  };

  // Clear the selection when the user closes the modal.
  const closeModalHandler = () => {
    setShowModal(false);
    setSelectedProduct([]);
  };

  return {
    orderList,
    loading,
    error,
    showModal,
    selectedProduct,
    viewDetailsHandler,
    closeModalHandler,
  };
};

export default useOrders;
