"use client";

import Link from "next/link";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "1rem",
        padding: "1rem",
        border: "1px solid #eee",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      {/* תמונה עם לינק */}
      <Link href={`/products/${product.id}`}>
        <img
          src={product.images[0]}
          alt={product.title}
          style={{ width: "100%", borderRadius: "0.8rem", cursor: "pointer" }}
        />
      </Link>

      {/* כותרת עם לינק */}
      <Link href={`/products/${product.id}`}>
        <h3 style={{ cursor: "pointer" }}>{product.title}</h3>
      </Link>

      <strong>₪{product.price}</strong>

      {/* כפתור מחוץ ללינק */}
      <AddToCartButton product={product} />
    </div>
  );
}
