import styles from "./styles.module.css";

type PageSuspenseFallbackProps = {
  message?: string;
  fullScreen?: boolean;
};

const PageSuspenseFallback = ({
  message = "Preparing your store...",
  fullScreen = false,
}: PageSuspenseFallbackProps) => {
  return (
    <div
      className={`${styles.fallbackContainer} ${fullScreen ? styles.fullScreen : ""}`.trim()}
      role="status"
      aria-live="polite"
    >
      <div className={styles.loaderContent}>
        <span className={styles.brandMark} aria-hidden="true">
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 8L14 20L21 8"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <p className={styles.brandName}>VELORA</p>
        <p className={styles.tagline}>Modern wardrobe essentials</p>
        <span className={styles.loadingBar} aria-hidden="true">
          <span className={styles.loadingBarFill} />
        </span>
        <p className={styles.message}>{message}</p>
      </div>
    </div>
  );
};

export default PageSuspenseFallback;
