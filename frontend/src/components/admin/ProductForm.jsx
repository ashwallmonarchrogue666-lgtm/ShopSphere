import { useEffect, useState } from "react";

function ProductForm({ onSubmit, product, isEditing }) {
  const [formData, setFormData] = useState({
  name: product?.name || "",
  description: product?.description || "",
  price: product?.price || "",
  stock: product?.stock || "",
  category: product?.category || "",
  image: product?.image || "",
});
useEffect(() => {
  if (product) {
    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      stock: product.stock || "",
      category: product.category || "",
      image: product.image || "",
    });
  }
}, [product]);
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <h2 className="text-2xl font-bold mb-4">
        Add Product
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
        rows="4"
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
        required
      />

      <input
        type="number"
        name="stock"
        placeholder="Stock"
        value={formData.stock}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      >
        <option value="">Select Category</option>
        <option>Mobiles</option>
        <option>Laptops</option>
        <option>Accessories</option>
        <option>Smart Devices</option>
        <option>Gaming</option>
      </select>

      <input
        type="text"
        name="image"
        placeholder="Image filename (iphone16pro.jpg)"
        value={formData.image}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

     <button
  type="submit"
  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
>
  {isEditing ? "Update Product" : "Add Product"}
</button>

    </form>
  );
}

export default ProductForm;