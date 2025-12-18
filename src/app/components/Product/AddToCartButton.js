"use client";

import { useAtom } from "jotai";
import { addToCartAtom } from "@/store/cartAtom";

export default function AddToCartButton({ product }) {
  const [, addToCart] = useAtom(addToCartAtom);

  return (
    <button
      onClick={() => addToCart(product)}
      className="button-click"
      style={{
        padding: "0.8rem 1.2rem",
        borderRadius: "0.8rem",
        border: "none",
        background: "#2563eb",
        color: "white",
        cursor: "pointer",
        fontWeight: 700,
      }}
    >
      הוספה לסל 🛒
    </button>
  );
}
