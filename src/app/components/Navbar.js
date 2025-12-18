"use client";

import Link from "next/link";
import { useAtom } from "jotai";
import { cartAtom } from "@/store/cartAtom";

export default function Navbar() {
  const [cartItems] = useAtom(cartAtom);

  return (
    <nav
      style={{
        padding: "1rem 2rem",
        borderBottom: "1px solid #eee",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "white",
      }}
    >
      {/* צד ימין – בית / לוגו */}
      <Link
        href="/"
        style={{ fontWeight: 900, fontSize: "1.2rem", textDecoration: "none" }}
      >
        🏠 MY SHOP
      </Link>

      {/* צד שמאל – קישורים */}
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link href="/products">מוצרים</Link>

        <Link href="/cart">
          סל 🛒
          {cartItems.length > 0 && (
            <span
              style={{
                marginRight: 6,
                background: "black",
                color: "white",
                borderRadius: "50%",
                padding: "0.2rem 0.5rem",
                fontSize: "0.8rem",
              }}
            >
              {cartItems.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
