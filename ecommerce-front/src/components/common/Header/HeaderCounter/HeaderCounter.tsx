import { memo, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";
const { container, totalNum, pumpAnimate, iconWrapper } = styles;
type HeaderCounterProps = {
  totalQuantity: number;
  svgIcon: React.ReactNode;
  to: string;
  title: string;
};
const HeaderCounter = ({
  totalQuantity,
  svgIcon,
  title,
  to,
}: HeaderCounterProps) => {
  const [isAnimate, setIsAnimate] = useState(false);
  // Remember the first render so saved items do not animate on page load.
  const isFirstRender = useRef(true);

  const quantityStyle = `${totalNum} ${isAnimate ? pumpAnimate : ""}`;
  const itemLabel = `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

  // Animate the cart count when it changes.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!totalQuantity) return;

    // Start the animation on the next browser frame.
    const animationFrame = requestAnimationFrame(() => setIsAnimate(true));
    const timeout = setTimeout(() => setIsAnimate(false), 300);

    return () => {
      // Cancel the scheduled update if the quantity changes or the component unmounts.
      cancelAnimationFrame(animationFrame);
      clearTimeout(timeout);
    };
  }, [totalQuantity]);

  // Use a real link so the counter is reachable with the keyboard.
  return (
    <Link
      to={to}
      className={container}
      aria-label={`${title}: ${itemLabel}`}
    >
      <div className={iconWrapper}>
        {svgIcon}
        {totalQuantity > 0 && (
          <div className={quantityStyle}>{totalQuantity}</div>
        )}
      </div>
      <h3>{title}</h3>
    </Link>
  );
};

export default memo(HeaderCounter);
