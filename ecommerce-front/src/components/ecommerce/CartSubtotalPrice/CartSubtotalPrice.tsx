import { useState } from "react";
import { Alert, Button, Modal, Spinner } from "react-bootstrap";
import { ShieldCheck, X } from "lucide-react";
import { motion } from "framer-motion";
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
        centered
        aria-labelledby="confirm-order-title"
        backdropClassName={styles.modalBackdrop}
        dialogClassName={styles.confirmDialog}
        contentClassName={styles.confirmContent}
      >
        <Modal.Header className={styles.modalHeader} closeButton={false}>
          <Modal.Title className={styles.modalTitle} id="confirm-order-title">
            Confirm Order
          </Modal.Title>
          <button
            type="button"
            className={styles.modalCloseIcon}
            onClick={modalHandler}
            disabled={loading}
            aria-label="Close confirmation dialog"
          >
            <X size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </Modal.Header>
        <Modal.Body className={styles.modalBody}>
          <motion.span
            className={styles.iconBadge}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            aria-hidden="true"
          >
            <ShieldCheck size={24} strokeWidth={1.75} />
          </motion.span>
          <p className={styles.confirmText}>
            Place your order for
            <span className={styles.confirmAmount}>
              {subtotal.toFixed(2)} EGP?
            </span>
          </p>
          {error && (
            <Alert variant="danger" className={styles.errorAlert} role="alert">
              {error}
            </Alert>
          )}
        </Modal.Body>
        <Modal.Footer className={styles.modalFooter}>
          <Button
            className={styles.cancelBtn}
            variant="secondary"
            onClick={modalHandler}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            className={styles.confirmBtn}
            variant="primary"
            onClick={placeOrderHandler}
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" aria-hidden="true" />
                <span>Placing Order...</span>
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
