import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Button, Modal, Table } from "react-bootstrap";
import { Heading } from "@components/common";
import { Loading, LottieHandler } from "@components/feedback";
import useOrders from "@hooks/useOrders";
import type { TOrderProduct } from "@customTypes/index";
import styles from "./Orders.module.css";

const formatCurrency = (amount: number) =>
  `${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} EGP`;

const Orders = () => {
  const {
    orderList,
    loading,
    error,
    showModal,
    selectedProduct,
    viewDetailsHandler,
    closeModalHandler,
  } = useOrders();

  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

  const openDetailsHandler = (orderId: number, items: TOrderProduct[]) => {
    setSelectedOrderId(orderId);
    viewDetailsHandler(items);
  };

  const handleCloseModal = () => {
    setSelectedOrderId(null);
    closeModalHandler();
  };

  const modalOrderTotal = selectedProduct.reduce(
    (sum, product) => sum + product.price * (product.quantity ?? 1),
    0,
  );

  return (
    <>
      <div className={styles.ordersHeader}>
        <Heading title="My Orders" />
        {orderList.length > 0 && (
          <span className={styles.orderCountBadge}>
            {orderList.length} {orderList.length === 1 ? "Order" : "Orders"}
          </span>
        )}
      </div>

      <Loading error={error} status={loading} type="table">
        {orderList.length > 0 ? (
          <div className={styles.ordersCard}>
            <Table responsive className={styles.ordersTable}>
              <thead>
                <tr>
                  <th>Order Number</th>
                  <th>Items</th>
                  <th>Total Price</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {orderList.map((order) => (
                  <tr key={order.id}>
                    <td className={styles.orderNumber}>#{order.id}</td>
                    <td>{order.items.length} item(s)</td>
                    <td className={styles.orderPrice}>
                      {formatCurrency(order.subtotal)}
                    </td>
                    <td>
                      <button
                        type="button"
                        className={styles.detailsBtn}
                        onClick={() =>
                          openDetailsHandler(order.id, order.items)
                        }
                      >
                        Product Details
                        <ArrowRight
                          size={15}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <LottieHandler message="You have no orders yet" type="empty" />
        )}
      </Loading>

      <Modal
        show={showModal}
        onHide={handleCloseModal}
        centered
        backdropClassName={styles.modalBackdrop}
        dialogClassName={styles.detailsModalDialog}
        contentClassName={styles.detailsModalContent}
      >
        <Modal.Header className={styles.modalHeader}>
          <div>
            <Modal.Title className={styles.modalTitle}>
              {selectedOrderId !== null
                ? `Order #${selectedOrderId} — Product Details`
                : "Product Details"}
            </Modal.Title>
            <p className={styles.modalSubtitle}>
              {selectedProduct.length}{" "}
              {selectedProduct.length === 1 ? "item" : "items"} in this order
            </p>
          </div>
          <button
            type="button"
            className={styles.modalCloseIcon}
            onClick={handleCloseModal}
            aria-label="Close modal"
          >
            <X size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </Modal.Header>

        <Modal.Body className={styles.modalBody}>
          {selectedProduct.map((product) => {
            const qty = product.quantity ?? 1;
            return (
              <div key={product.id} className={styles.modalItemCard}>
                <img
                  src={product.img}
                  alt={product.title}
                  className={styles.modalItemThumb}
                />
                <div className={styles.modalItemInfo}>
                  <h4 className={styles.modalItemTitle}>{product.title}</h4>
                  <div className={styles.modalItemMeta}>
                    <span className={styles.modalUnitPrice}>
                      {formatCurrency(product.price)}
                    </span>
                    <span className={styles.qtyPill}>Qty: {qty}</span>
                  </div>
                </div>
                <span className={styles.modalLineTotal}>
                  {formatCurrency(product.price * qty)}
                </span>
              </div>
            );
          })}
        </Modal.Body>

        <Modal.Footer className={styles.modalFooter}>
          <div className={styles.modalTotalWrap}>
            <span className={styles.modalTotalLabel}>Order Total:</span>
            <span className={styles.modalTotalValue}>
              {formatCurrency(modalOrderTotal)}
            </span>
          </div>
          <Button className={styles.closeModalBtn} onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Orders;
