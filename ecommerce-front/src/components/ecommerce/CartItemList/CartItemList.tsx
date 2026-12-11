import type { TProduct } from "@customTypes/product.types";
import { motion } from "framer-motion";
import { EASE_OUT } from "@utilities/motion";
import CartItem from "../CartItem/CartItem";

type CartItemListProps = {
  products: TProduct[];
  changeQuantityHandler: (id: number, quantity: number) => void;
  removeItemHandler: (id: number) => void;
};

const CartItemList = ({
  products,
  changeQuantityHandler,
  removeItemHandler,
}: CartItemListProps) => {
  // Create a CartItem for each product and pass the available actions.
  const renderList = products.map((el, index) => (
    <motion.div
      key={el.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index, 5) * 0.05,
        ease: EASE_OUT,
      }}
    >
      <CartItem
        {...el}
        changeQuantityHandler={changeQuantityHandler}
        removeItemHandler={removeItemHandler}
      />
    </motion.div>
  ));

  return <div>{renderList}</div>;
};

export default CartItemList;
