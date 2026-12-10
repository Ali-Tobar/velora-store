import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import {
  actGetFeaturedProducts,
  cleanUpProductsRecords,
} from "@store/products/productsSlice";

const useFeaturedProducts = () => {
  const dispatch = useAppDispatch();
  const { loading, error, records } = useAppSelector((state) => state.products);
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItemsId = useAppSelector((state) => state.wishlist.itemsId);
  const userAccessToken = useAppSelector((state) => state.auth.accessToken);
  const isAuthenticated = Boolean(userAccessToken);

  const productFullInfo = records.map((el) => ({
    ...el,
    quantity: cartItems[el.id] || 0,
    isLiked: wishlistItemsId.includes(el.id),
    isAuthenticated,
  }));

  useEffect(() => {
    const promise = dispatch(actGetFeaturedProducts());

    return () => {
      // Clear featured records on unmount so Products.tsx never flashes stale items.
      dispatch(cleanUpProductsRecords());
      promise.abort();
    };
  }, [dispatch]);

  return { loading, error, productFullInfo, isAuthenticated };
};

export default useFeaturedProducts;
