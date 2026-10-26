import type { Metadata } from "next";
import CartView from "./cart-view";

export const metadata: Metadata = {
  title: "Your Enquiry Bag | Rajat Gems and Jewelleries",
  description: "Review the jewellery pieces you would like to ask about.",
};

export default function CartPage() {
  return <CartView />;
}
