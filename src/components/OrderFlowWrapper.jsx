"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useAppContext } from "../context/AppContext";

// The order drawer (875 lines plus order data) loads only once the
// visitor has something in the basket or opens it. Pages with an empty
// basket never download it.
const OrderFlow = dynamic(() => import("./OrderFlow"), { ssr: false });

export default function OrderFlowWrapper() {
  const pathname = usePathname();
  const { cartCount, isCartOpen } = useAppContext();

  if (pathname?.startsWith("/admin")) return null;
  if (!isCartOpen && cartCount === 0) return null;

  return <OrderFlow />;
}
