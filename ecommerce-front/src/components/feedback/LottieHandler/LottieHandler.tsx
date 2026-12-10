import { Lottie } from "lottie-react";
import notFound from "@assets/lottieFiles/notFound.json";
import empty from "@assets/lottieFiles/empty.json";
import loading from "@assets/lottieFiles/loading.json";
import error from "@assets/lottieFiles/error.json";
import success from "@assets/lottieFiles/success.json";

import styles from "./styles.module.css";

const lottieFilesMap = {
  notFound,
  empty,
  loading,
  error,
  success,
};

type LottieHandlerProps = {
  type: keyof typeof lottieFilesMap;
  message?: string;
  className?: string;
};

const LottieHandler = ({ type, message, className }: LottieHandlerProps) => {
  const lottie = lottieFilesMap[type];
  const messageStyle = type === "error" ? styles.errorMessage : styles.message;

  return (
    <div className={`${styles.container} ${className ?? ""}`.trim()}>
      <div className={styles.lottieAnimation}>
        <Lottie src={lottie} loop autoplay />
      </div>
      {message && <p className={messageStyle}>{message}</p>}
    </div>
  );
};

export default LottieHandler;
