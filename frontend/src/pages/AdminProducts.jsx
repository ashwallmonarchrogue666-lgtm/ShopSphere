import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import ProductTable from "../components/admin/ProductTable";
import ProductModal from "../components/admin/ProductModal";
import ProductForm from "../components/admin/ProductForm";
import { 
  createProduct, 
  getProducts, 
  updateProduct, 
  deleteProduct,
  searchProducts
} from "../services/api";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
const [isEditing, setIsEditing] = useState(false);

const [search, setSearch] = useState("");
const [category, setCategory] = useState("");
const [sort, setSort] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);
  async function handleSearch() {
  try {
   const data = await searchProducts(
  search,
  category,
  sort
);

    setProducts(data);

  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

  async function loadProducts() {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  }
  async function handleCreateProduct(product) {
  try {
    await createProduct(product);

    await loadProducts();
    toast.success("Product added successfully");

    setIsModalOpen(false);

  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
async function handleUpdateProduct(productData) {
  try {
    await updateProduct(editingProduct.id, productData);

    await loadProducts();
    toast.success("Product updated successfully");

    setIsModalOpen(false);
    setEditingProduct(null);
    setIsEditing(false);

  } catch (error) {
    console.error(error);
    alert(error.message);
  }
}
async function handleDeleteProduct(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    await deleteProduct(id);

    await loadProducts();
    toast.success("Product deleted successfully");

  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
function handleEdit(product) {
  setEditingProduct(product);
  setIsEditing(true);
  setIsModalOpen(true);
}
  return (
    <div className="max-w-7xl mx-auto p-8">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Product Management
        </h1>

        <button
  onClick={() => setIsModalOpen(true)}
  className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
>
  + Add Product
</button>
      </div>
      <div className="flex gap-4 mb-6">
        <select
  value={sort}
  onChange={(e) => setSort(e.target.value)}
  className="border rounded-lg p-3"
>

  <option value="">
    Sort By
  </option>

  <option value="price_asc">
    Price: Low to High
  </option>

  <option value="price_desc">
    Price: High to Low
  </option>

  <option value="stock_desc">
    Stock Available
  </option>

</select>

  <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="border rounded-lg p-3 flex-1"
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="border rounded-lg p-3"
  >
    <option value="">All Categories</option>
    <option value="Mobiles">Mobiles</option>
    <option value="Laptops">Laptops</option>
    <option value="Accessories">Accessories</option>
    <option value="Gaming">Gaming</option>
    <option value="Smart Devices">Smart Devices</option>
  </select>

  <button
    onClick={handleSearch}
    className="bg-blue-600 text-white px-5 rounded-lg"
  >
    Search
  </button>

</div>

<ProductTable
  products={products}
  onEdit={handleEdit}
  onDelete={handleDeleteProduct}
/>
   <ProductModal
  isOpen={isModalOpen}
  onClose={() => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setIsEditing(false);
  }}
>
<ProductForm
  onSubmit={isEditing ? handleUpdateProduct : handleCreateProduct}
  product={editingProduct}
  isEditing={isEditing}
/>
</ProductModal>

    </div>
  );
}

export default AdminProducts;