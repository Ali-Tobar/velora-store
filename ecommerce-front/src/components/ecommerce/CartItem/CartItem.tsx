import { Form, Button } from "react-bootstrap";
import styles from "./styles.module.css";
import type { TProduct } from "@customTypes/product.types";
import { memo } from "react";
import ProductInfo from "../ProductInfo/ProductInfo";

const { cartItem, cartItemSelection, removeBtn } = styles;

type CartItemProps = TProduct & {
  changeQuantityHandler: (id: number, quantity: number) => void;
  removeItemHandler: (id: number) => void;
};

const CartItem = memo(
  ({
    id,
    title,
    img,
    price,
    max,
    quantity,
    changeQuantityHandler,
    removeItemHandler,
  }: CartItemProps) => {
    // Create quantity options based on the maximum available amount.
    const renderOptions = Array(max)
      .fill(0)
      .map((_, idx) => {
        const optionValue = idx + 1;
        return (
          <option value={optionValue} key={optionValue}>
            {optionValue}
          </option>
        );
      });

    // Convert the selected value to a number and update it in the cart.
    const changeQuantity = (event: React.ChangeEvent<HTMLSelectElement>) => {
      const quantity = +event.target.value;
      changeQuantityHandler(id, quantity);
    };

    return (
      <div className={cartItem}>
        {/* Keep quantity controls beside the shared product details. */}
        <ProductInfo direction="row" img={img} price={price} title={title}>
          <Button
            className={`${removeBtn} mt-auto`}
            onClick={() => removeItemHandler(id)}
          >
            Remove
          </Button>
        </ProductInfo>

        <div className={cartItemSelection}>
          <Form.Label htmlFor={`quantity-${id}`} className="d-block mb-1">
            Quantity
          </Form.Label>
          <Form.Select
            id={`quantity-${id}`}
            value={quantity}
            onChange={changeQuantity}
            aria-label={`Quantity for ${title}`}
          >
            {renderOptions}
          </Form.Select>
        </div>
      </div>
    );
  },
);

export default CartItem;
