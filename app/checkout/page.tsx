import type { Metadata } from "next";
import CheckoutView from "./checkout-view";

export const metadata: Metadata = {
  title: "Enquiry Checkout | Rajat Gems and Jewelleries",
  description: "Review selected jewellery pieces and prepare a price enquiry.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
