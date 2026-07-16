function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-6xl font-bold mb-6">
          Welcome to ShopSphere
        </h1>

        <p className="text-xl mb-8">
          Discover amazing products at unbeatable prices.
        </p>

        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-200 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}

export default Hero;