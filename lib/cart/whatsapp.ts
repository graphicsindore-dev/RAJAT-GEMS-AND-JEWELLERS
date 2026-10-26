export type WhatsAppEnquiryLine = Readonly<{
  productId: string;
  productName: string;
  quantity: number;
}>;

const businessWhatsAppNumber = "919926357777";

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

export function buildWhatsAppEnquiryUrl(items: readonly WhatsAppEnquiryLine[]): string {
  const encodedMessage = encodeURIComponent(buildWhatsAppEnquiryMessage(items));
  return `https://wa.me/${businessWhatsAppNumber}?text=${encodedMessage}`;
}
