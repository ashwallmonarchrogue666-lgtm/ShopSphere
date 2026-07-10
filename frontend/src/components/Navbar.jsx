function Navbar() {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">
        ShopSphere
      </h1>

      <div className="flex gap-6">
        <a href="/" className="hover:text-blue-600">
          Home
        </a>

        <a href="/products" className="hover:text-blue-600">
          Products
        </a>

        <a href="/cart" className="hover:text-blue-600">
          Cart 🛒
        </a>

        <a href="/login" className="hover:text-blue-600">
          Login
        </a>
      </div>
    </nav>
  );
}

export default Navbar;