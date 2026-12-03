export type WhatsAppEnquiryLine = Readonly<{
  productId: string;
  productName: string;
  quantity: number;
}>;

// Country code + number, no "+" or spaces (wa.me format). Change here if the client gives a new number.
const businessWhatsAppNumber = "919926357777";

// The text that gets pre-filled in WhatsApp. Customer still has to press Send.
export function buildWhatsAppEnquiryMessage(items: readonly WhatsAppEnquiryLine[]): string {
  const productLines = items.map(
    ({ productName, productId, quantity }) =>
      `${productName} — Quantity: ${quantity} (Product ID: ${productId})`,
  );

  return [
    "Hello Rajat Gems & Jewelleries,",
    "",
    "I would like to enquire about the following jewellery pieces:",
    "",
    ...productLines,
    "",
    "Please share the details and pricing.",
    "",
    "Thank you.",
  ].join("\n");
}

// encodeURIComponent so spaces, new lines and "&" survive inside the link.
export function buildWhatsAppEnquiryUrl(items: readonly WhatsAppEnquiryLine[]): string {
  const encodedMessage = encodeURIComponent(buildWhatsAppEnquiryMessage(items));
  return `https://wa.me/${businessWhatsAppNumber}?text=${encodedMessage}`;
}
