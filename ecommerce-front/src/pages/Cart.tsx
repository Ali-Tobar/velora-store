import { Heading } from "@components/common";
import { CartItemList, CartSubtotalPrice } from "@components/ecommerce";
import { Loading, LottieHandler } from "@components/feedback";
import useCart from "@hooks/useCart";
const Cart = () => {
  const {
    loading,
    error,
    products,
    userAccessToken,
    placeOrderStatus,
    changeQuantityHandler,
    removeItemHandler,
  } = useCart();
  return (
    <>
      <Heading title="Your Cart" />
      <Loading status={loading} error={error} type="cart">
        {products.length ? (
          <>
            <CartItemList
              products={products}
              changeQuantityHandler={changeQuantityHandler}
              removeItemHandler={removeItemHandler}
            />
            {/* Pass login state so the summary can control access to checkout. */}
            <CartSubtotalPrice
              products={products}
              userAccessToken={userAccessToken}
            />
          </>
        ) : (
          placeOrderStatus === "succeeded" ? (
            <LottieHandler
              message="Your order has been placed successfully"
              type="success"
            />
          ) : (
            <LottieHandler type="empty" message="Your cart is empty" />
          )
        )}
      </Loading>
    </>
  );
};

export default Cart;
