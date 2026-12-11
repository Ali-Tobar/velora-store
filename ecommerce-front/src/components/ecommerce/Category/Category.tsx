import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { TCategory } from "@customTypes/category.types";
import styles from "./styles.module.css";
const { category, categoryImg, categoryTitle, categoryLink } = styles;

const Category = ({ title, img, prefix }: TCategory) => {
  // Open the products page for this category when clicked.
  return (
    <Link className={categoryLink} to={`/products/${prefix}`}>
      <motion.div
        className={category}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      >
        <div className={categoryImg}>
          <img src={img} alt={title} />
        </div>
        <h4 className={categoryTitle}>{title}</h4>
      </motion.div>
    </Link>
  );
};

export default Category;
