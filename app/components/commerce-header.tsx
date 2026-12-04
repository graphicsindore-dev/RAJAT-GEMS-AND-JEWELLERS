import SiteHeader from "./site-header";

type CommerceHeaderProps = {
  currentPage?: "cart" | "checkout";
};

export default function CommerceHeader({ currentPage }: CommerceHeaderProps) {
  return <SiteHeader currentPage={currentPage} />;
}
