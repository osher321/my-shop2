"use client";

import { useAtom } from "jotai";
import { cartAtom, removeFromCartAtom, changeQtyAtom } from "@/store/cartAtom";
import Link from "next/link";

export default function CartPage() {
  const [cartItems] = useAtom(cartAtom);
  const [, removeItem] = useAtom(removeFromCartAtom);
  const [, changeQty] = useAtom(changeQtyAtom);

  if (cartItems.length === 0) {
    return (
      <main style={{ padding: "2rem", maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🛒 סל קניות</h1>
        <p>הסל ריק.</p>
      </main>
    );
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );

  return (
    <main style={{ padding: "2rem", maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>🛒 סל קניות</h1>

      <div style={{ display: "grid", gap: "1rem" }}>
        {cartItems.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              border: "1px solid #eee",
              borderRadius: "1rem",
              padding: "1rem",
              display: "grid",
              gridTemplateColumns: "90px 1fr auto",
              gap: "1rem",
              alignItems: "center",
            }}
          >
            <img
              src={item.images?.[0]}
              alt={item.title}
              style={{
                width: 90,
                height: 70,
                objectFit: "cover",
                borderRadius: "0.6rem",
              }}
            />

            <div>
              <div style={{ fontWeight: 800 }}>{item.title}</div>
              <div style={{ opacity: 0.8 }}>₪{item.price}</div>

              <div
                style={{
                  marginTop: "0.6rem",
                  display: "flex",
                  gap: "0.5rem",
                  alignItems: "center",
                }}
              >
                <button
                  onClick={() => changeQty({ id: item.id, delta: -1 })}
                  style={qtyBtn}
                >
                  −
                </button>

                <span
                  style={{
                    minWidth: 30,
                    textAlign: "center",
                    fontWeight: 800,
                  }}
                >
                  {item.qty || 1}
                </span>

                <button
                  onClick={() => changeQty({ id: item.id, delta: +1 })}
                  style={qtyBtn}
                >
                  +
                </button>
              </div>
            </div>

            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 900 }}>
                ₪{(item.price * (item.qty || 1)).toLocaleString()}
              </div>

              <button
                onClick={() => removeItem(item.id)}
                style={{
                  marginTop: "0.6rem",
                  background: "transparent",
                  border: "1px solid #ddd",
                  padding: "0.5rem 0.8rem",
                  borderRadius: "0.7rem",
                  cursor: "pointer",
                }}
              >
                מחק
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* סיכום + מעבר לתשלום */}
      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          borderRadius: "1rem",
          border: "1px solid #eee",
          background: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: 900,
          fontSize: "1.2rem",
        }}
      >
        <span>סה״כ</span>
        <span>₪{total.toLocaleString()}</span>
      </div>

      <Link href="/checkout">
        <button
          style={{
            marginTop: "1.5rem",
            width: "100%",
            padding: "1rem",
            backgroundColor: "#2563eb",
            color: "white",
            fontSize: "1.1rem",
            fontWeight: 800,
            border: "none",
            borderRadius: "0.8rem",
            cursor: "pointer",
          }}
        >
          המשך לתשלום
        </button>
      </Link>
    </main>
  );
}

const qtyBtn = {
  width: 36,
  height: 36,
  borderRadius: "0.7rem",
  border: "1px solid #ddd",
  background: "white",
  cursor: "pointer",
  fontSize: "1.1rem",
  fontWeight: 900,
};
