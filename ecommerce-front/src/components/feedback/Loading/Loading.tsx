import type { TLoading } from "@customTypes/shared.types";
import {
  CategorySkeleton,
  ProductSkeleton,
  CartSkeleton,
  TableSkeleton,
} from "../skeletons";
import LottieHandler from "../LottieHandler/LottieHandler";

const skeletonsTypes = {
  category: CategorySkeleton,
  product: ProductSkeleton,
  cart: CartSkeleton,
  table: TableSkeleton,
};

type TLoadingType = keyof typeof skeletonsTypes;

type LoadingProps = {
  status: TLoading;
  error: null | string;
  children: React.ReactNode;
  type?: TLoadingType;
};

// Show the right skeleton or styled message for each request status.
const Loading = ({
  status,
  error,
  children,
  type = "category",
}: LoadingProps) => {
  const Component = skeletonsTypes[type];

  if (status === "pending") {
    return <Component />;
  }

  if (status === "failed") {
    return <LottieHandler type="error" message={error ?? undefined} />;
  }

  // Show the page content when there is no error.
  return <>{children}</>;
};

export default Loading;
