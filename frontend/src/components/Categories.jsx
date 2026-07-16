function Categories() {
  const categories = [
    "Mobiles",
    "Laptops",
    "Fashion",
    "Accessories",
  ];

  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-center mb-10">
        Shop by Category
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {categories.map((category) => (
          <div
            key={category}
            className="bg-white shadow rounded-xl p-8 text-center hover:shadow-xl cursor-pointer"
          >
            <h3 className="text-xl font-semibold">
              {category}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;