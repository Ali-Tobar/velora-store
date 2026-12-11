import { useEffect } from "react";

// Fade out the static splash from index.html once React has painted.
const BootLoaderCleanup = () => {
  useEffect(() => {
    const bootLoader = document.getElementById("boot-loader");
    if (!bootLoader) return;

    const frame = requestAnimationFrame(() => {
      bootLoader.classList.add("is-hidden");
      window.setTimeout(() => bootLoader.remove(), 400);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
};

export default BootLoaderCleanup;
