import type * as React from "react";
import styles from "./styles.module.css";

type TProductInfoProps = {
  title: string;
  price: number;
  img: string;
  quantity?: number;
  direction?: "row" | "column";
  children?: React.ReactNode;
  style?: React.CSSProperties;
};

// Shared image, title, and price layout for product cards and cart items.
const ProductInfo = ({
  title,
  price,
  img,
  quantity,
  direction = "row",
  children,
  style,
}: TProductInfoProps) => {
  return (
    <div className={`${styles.productInfo} ${styles[direction]}`} style={style}>
      <div className={styles.imageContainer}>
        <img className={styles.productImg} src={img} alt={title} />
      </div>
      <div className={styles.details}>
        <h2 title={title}>{title}</h2>
        <h3>{price.toFixed(2)} EGP</h3>
        {/* Cart quantities are only shown in order details when provided. */}
        {quantity && (
          <>
            <p>Total Quantity: {quantity}</p>
            <p>Total Price: {(price * quantity).toFixed(2)} EGP</p>
          </>
        )}
        {children}
      </div>
    </div>
  );
};

export default ProductInfo;