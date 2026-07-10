function Home() {
  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">

        <h1 className="text-6xl font-bold text-gray-900">
          Welcome to ShopSphere
        </h1>

        <p className="mt-6 text-xl text-gray-600">
          Your modern online shopping destination
        </p>

        <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
          Explore Products
        </button>

      </div>
    </section>
  );
}

export default Home;