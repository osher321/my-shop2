import products from "@/data/products";
import AddToCartButton from "@/app/components/Product/AddToCartButton";

export default async function ProductPage({ params }) {
  const { id } = await params;

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <main style={{ padding: "2rem" }}>
        <h1>מוצר לא נמצא</h1>
      </main>
    );
  }

  return (
    <main style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>
        {product.title}
      </h1>

      <img
        src={product.images[0]}
        alt={product.title}
        style={{ width: "100%", maxWidth: "400px", marginBottom: "1rem" }}
      />

      <p style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>
        {product.description}
      </p>

      <p style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1.5rem" }}>
        ₪{product.price.toLocaleString()}
      </p>

      {/* כפתור Client – חובה לשלוח מוצר שלם */}
      <AddToCartButton product={product} />
    </main>
  );
}
