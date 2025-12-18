import ProductList from './components/Product/ProductList';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">ברוכים הבאים לחנות שלנו</h1>
          <p className="text-xl md:text-2xl opacity-90">המוצרים הכי טובים במחירים הכי שווים</p>
        </div>
      </section>

      {/* רשימת המוצרים */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">המוצרים שלנו</h2>
        <ProductList />
      </section>
    </main>
  );
}