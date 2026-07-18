function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left px-6 py-3">Image</th>
            <th className="text-left px-6 py-3">Name</th>
            <th className="text-left px-6 py-3">Category</th>
            <th className="text-left px-6 py-3">Price</th>
            <th className="text-left px-6 py-3">Stock</th>
            <th className="text-center px-6 py-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-t hover:bg-gray-50"
            >
              <td className="px-6 py-4">
                <img
                  src={`/images/${product.image}`}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded"
                />
              </td>

              <td className="px-6 py-4 font-medium">
                {product.name}
              </td>

              <td className="px-6 py-4">
                {product.category}
              </td>

              <td className="px-6 py-4">
                ₹{Number(product.price).toLocaleString()}
              </td>

              <td className="px-6 py-4">
                {product.stock}
              </td>

              <td className="px-6 py-4 text-center">
                <button
                 onClick={() => onEdit(product)}
                 className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(product.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
               Delete
               </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;