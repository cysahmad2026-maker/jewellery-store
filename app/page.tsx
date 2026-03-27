export default function Home() {
  const products = [
    {
      name: "Gold Ring",
      price: "Rs 5000",
      image: "https://picsum.photos/400/300?random=1",
    },
    {
      name: "Necklace",
      price: "Rs 8000",
      image: "https://picsum.photos/400/300?random=2",
    },
    {
      name: "Bracelet",
      price: "Rs 3000",
      image: "https://picsum.photos/400/300?random=3",
    },
  ];

  return (
    <main className="min-h-screen bg-yellow-50 text-black">
      <nav className="flex items-center justify-between border-b bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold">💎 Jewellery Store</h1>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      <section className="px-6 py-16 text-center">
        <h2 className="text-5xl font-bold">Elegant Jewellery for Every Occasion</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Discover beautiful rings, necklaces, and bracelets with a premium look.
        </p>
        <button className="mt-6 rounded-full bg-black px-6 py-3 text-white">
          Shop Now
        </button>
      </section>

      <section className="px-6 pb-16">
        <h3 className="mb-8 text-center text-3xl font-bold">Featured Products</h3>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((product, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:scale-105"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <h4 className="text-xl font-semibold">{product.name}</h4>
                <p className="mt-2 text-gray-600">{product.price}</p>
                <button className="mt-4 rounded-lg bg-yellow-500 px-4 py-2 text-white">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-black px-6 py-4 text-center text-white">
        © 2025 Jewellery Store. All rights reserved.
      </footer>
    </main>
  );
}