import {
  Layers,
  RotateCcw,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

export type TValueProposition = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type TBrandPillar = {
  index: string;
  title: string;
  description: string;
};

export const VALUE_PROPOSITIONS: TValueProposition[] = [
  {
    id: "shipping",
    title: "Free Shipping Over $150",
    description:
      "Tracked delivery on all orders with plastic-free, recyclable packaging.",
    icon: Truck,
  },
  {
    id: "returns",
    title: "30-Day Returns",
    description:
      "Straightforward exchanges and refunds within 30 days of delivery.",
    icon: RotateCcw,
  },
  {
    id: "checkout",
    title: "Account & Order History",
    description:
      "Sign in to keep your wishlist saved and track every order from your profile.",
    icon: ShieldCheck,
  },
  {
    id: "materials",
    title: "Everyday Materials",
    description:
      "Breathable linen, organic cotton, and merino wool built for regular wear.",
    icon: Layers,
  },
];

export const BRAND_PILLARS: TBrandPillar[] = [
  {
    index: "01",
    title: "Practical Design",
    description:
      "Clean cuts and neutral tones that pair easily with what you already own.",
  },
  {
    index: "02",
    title: "Honest Fabrics",
    description:
      "Breathable linen, combed cotton, and merino wool chosen for comfort and durability.",
  },
  {
    index: "03",
    title: "Consistent Fit",
    description:
      "Reliable sizing across menswear, womenswear, kids, baby, and activewear.",
  },
];
