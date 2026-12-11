import { memo, useEffect, useState } from "react";
import { Button, Spinner, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import type { TProduct } from "@customTypes/product.types";
import { EASE_OUT } from "@utilities/motion";
import ProductInfo from "../ProductInfo/ProductInfo";
import styles from "./styles.module.css";
import { useAppDispatch } from "@store/hooks";
import { addToCart } from "@store/cart/cartSlice";
import Like from "@assets/svg/like.svg?react";
import LikeFill from "@assets/svg/like-fill.svg?react";
import { actLikeToggle } from "@store/wishlist/wishlistSlice";
const { product, maximumNotice, addToCartBtn, wishlistBtn } = styles;

// Avoid rendering this product again when its props have not changed.
const Product = ({
  id,
  title,
  price,
  img,
  max,
  quantity,
  isLiked,
  isAuthenticated,
}: TProduct) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  const [isBtnDisabled, setIsBtnDisabled] = useState(false);

  const [isLoading, setIsLoading] = useState(false); //Local State

  // Show how many more items can be added.
  const currentRemainingQuantity = max - (quantity ?? 0);
  const quantityReachedToMax = currentRemainingQuantity <= 0 ? true : false;

  // Enable the button again shortly after an item is added.
  useEffect(() => {
    if (!isBtnDisabled) {
      return;
    }

    const debounce = setTimeout(() => {
      setIsBtnDisabled(false);
    }, 300);
    return () => clearTimeout(debounce);
  }, [isBtnDisabled]);

  // Add this product to the cart and briefly disable the button.
  const handleAddToCart = () => {
    dispatch(addToCart(id));
    setIsBtnDisabled(true);
  };

  const likeToggleHandler = () => {
    if (isAuthenticated) {
      if (!isLoading) {
        setIsLoading(true);
        // Unwrap the thunk result and stop the spinner after a successful toggle.
        dispatch(actLikeToggle(id))
          .unwrap()
          .then(() => setIsLoading(false))
          .catch(() => setIsLoading(false));
      }
    } else {
      setShowModal(true);
    }
  };
  // Show the product details and its add-to-cart button.
  return (
    <>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Login Required</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          You need to login first to add this item to your wishlist.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => navigate("/login")}>
            Login
          </Button>
        </Modal.Footer>
      </Modal>
      <motion.div
        className={product}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        whileHover={{ y: -6 }}
      >
        {/* ProductInfo provides shared details; its children hold product actions. */}
        <ProductInfo direction="column" img={img} price={price} title={title}>
          <button
            type="button"
            className={wishlistBtn}
            aria-label={
              isLiked
                ? `Remove ${title} from wishlist`
                : `Add ${title} to wishlist`
            }
            onClick={likeToggleHandler}
            disabled={isLoading}
          >
            {isLoading ? (
              <Spinner animation="border" size="sm" variant="primary" />
            ) : isLiked ? (
              <LikeFill />
            ) : (
              <Like />
            )}
          </button>
          <p className={maximumNotice}>
            {quantityReachedToMax
              ? "Maximum limit reached"
              : `You can add ${currentRemainingQuantity} more`}
          </p>
          <Button
            className={addToCartBtn}
            onClick={handleAddToCart}
            disabled={isBtnDisabled || quantityReachedToMax}
          >
            {isBtnDisabled ? (
              <>
                <Spinner animation="border" size="sm" />
                Adding...
              </>
            ) : (
              "Add to cart"
            )}
          </Button>
        </ProductInfo>
      </motion.div>
    </>
  );
};

export default memo(Product);
