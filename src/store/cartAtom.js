import { atom } from "jotai";

export const cartAtom = atom([]);

// מוסיף מוצר: אם כבר קיים, מעלה qty
export const addToCartAtom = atom(null, (get, set, product) => {
  const cart = get(cartAtom);
  const existing = cart.find((i) => i.id === product.id);

  if (existing) {
    set(
      cartAtom,
      cart.map((i) =>
        i.id === product.id ? { ...i, qty: (i.qty || 1) + 1 } : i
      )
    );
  } else {
    set(cartAtom, [...cart, { ...product, qty: 1 }]);
  }
});

// מחיקה מלאה של מוצר
export const removeFromCartAtom = atom(null, (get, set, id) => {
  const cart = get(cartAtom);
  set(cartAtom, cart.filter((i) => i.id !== id));
});

// שינוי כמות: +1 / -1 (אם יורד ל-0 מוחק)
export const changeQtyAtom = atom(null, (get, set, { id, delta }) => {
  const cart = get(cartAtom);

  const updated = cart
    .map((i) =>
      i.id === id ? { ...i, qty: Math.max(0, (i.qty || 1) + delta) } : i
    )
    .filter((i) => (i.qty || 1) > 0);

  set(cartAtom, updated);
});
