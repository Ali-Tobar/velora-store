import { Heading } from "@components/common";
import { Button, Modal, Table } from "react-bootstrap";
import { Loading, LottieHandler } from "@components/feedback";
import { ProductInfo } from "@components/ecommerce";
import useOrders from "@hooks/useOrders";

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

  return (
    <>
      <Heading title="My Orders" />
      <Loading error={error} status={loading} type="table">
        {orderList.length > 0 ? (
          <Table bordered hover striped responsive>
            <thead>
              <tr>
                <th>Order Number</th>
                <th>Items</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              {orderList.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>
                    {order.items.length} item(s) /{" "}
                    {/* Open the products belonging to this order. */}
                    <Button
                      variant="link"
                      className="p-0"
                      onClick={() => viewDetailsHandler(order.items)}
                    >
                      Product Details
                    </Button>
                  </td>
                  <td>{order.subtotal.toFixed(2)} EGP</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          // Give new customers a clear message instead of an empty table.
          <LottieHandler message="You have no orders yet" type="empty" />
        )}
      </Loading>
      {/* Show each selected product with its quantity and line total. */}
      <Modal show={showModal} onHide={closeModalHandler} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Product Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedProduct.map((product) => (
            <div key={product.id} className="mb-4">
              <ProductInfo
                title={product.title}
                price={product.price}
                img={product.img}
                quantity={product.quantity}
                direction="column"
              />
            </div>
          ))}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Orders;
