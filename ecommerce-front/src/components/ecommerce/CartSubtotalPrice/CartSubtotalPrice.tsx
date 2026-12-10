import { useState } from "react";
import { Alert, Button, Modal, Spinner } from "react-bootstrap";
import { useAppDispatch } from "@store/hooks";
import { clearCartAfterPlaceOrder } from "@store/cart/cartSlice";
import { actPlaceOrder } from "@store/orders/ordersSlice";
import type { TProduct } from "@customTypes/product.types";
import styles from "./styles.module.css";

type CartSubtotalPriceProps = {
  products: TProduct[];
  userAccessToken: string | null;
};

const CartSubtotalPrice = ({
  products,
  userAccessToken,
}: CartSubtotalPriceProps) => {
  const dispatch = useAppDispatch();
  // Keep checkout dialog state separate from cart loading state.
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subtotal = products.reduce((accumulator, el) => {
    const price = el.price;
    const quantity = el.quantity;
    if (quantity && typeof quantity === "number") {
      return accumulator + price * quantity;
    } else {
      return accumulator;
    }
  }, 0);

  // Clear a previous error whenever the confirmation dialog opens or closes.
  const modalHandler = () => {
    // Keep the dialog open until the order request finishes.
    if (loading) return;
    setShowModal((isOpen) => !isOpen);
    setError(null);
  };

  // Keep the cart unchanged unless the order is saved successfully.
  const placeOrderHandler = async () => {
    setLoading(true);
    setError(null);

    try {
      await dispatch(actPlaceOrder(subtotal)).unwrap();
      dispatch(clearCartAfterPlaceOrder());
      setShowModal(false);
    } catch (error) {
      setError(
        typeof error === "string"
          ? error
          : "Unable to place your order. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.subtotal}>
        <span>Subtotal:</span>
        <span>{subtotal.toFixed(2)} EGP</span>
      </div>
      {/* Only signed-in users can start the checkout flow. */}
      {userAccessToken && (
        <Button className={styles.placeOrderBtn} onClick={modalHandler}>
          Place Order
        </Button>
      )}
      <Modal
        backdrop="static"
        keyboard={!loading}
        onHide={modalHandler}
        show={showModal}
      >
        <Modal.Header closeButton={!loading}>
          <Modal.Title>Confirm Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Place your order for {subtotal.toFixed(2)} EGP?</p>
          {error && (
            <Alert variant="danger" role="alert">
              {error}
            </Alert>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={modalHandler} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={placeOrderHandler}
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" aria-hidden="true" />
                <span className="ms-2">Placing Order...</span>
              </>
            ) : (
              "Confirm"
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CartSubtotalPrice;
