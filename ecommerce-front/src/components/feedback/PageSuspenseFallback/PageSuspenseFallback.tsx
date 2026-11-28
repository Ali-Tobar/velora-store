import LottieHandler from "../LottieHandler/LottieHandler";
import styles from "./styles.module.css";

type PageSuspenseFallbackProps = {
  message?: string;
};

const PageSuspenseFallback = ({
  message = "Loading, please wait...",
}: PageSuspenseFallbackProps) => {
  return (
    <div className={styles.fallbackContainer}>
      <div className={styles.brandBadge}>
        <span className={styles.brandName}>
          Velora
        </span>
      </div>
      <LottieHandler type="loading" message={message} />
    </div>
  );
};

export default PageSuspenseFallback;
