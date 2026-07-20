import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { useSearchParams } from "react-router-dom";

const [searchParams] = useSearchParams();

const category = searchParams.get("category");

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);


 useEffect(() => {

  async function fetchProducts(){

    try {

      let data;


      if(category){

        data = await searchProducts("", category, "");

      } 
      else {

        data = await getProducts();

      }


      setProducts(data);


    } catch(error){

      console.log(error.message);

    }

  }


  fetchProducts();


}, [category]);
  if (loading) {
    return (
      <h2 className="text-3xl p-10">
        Loading Products...
      </h2>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
  <div className="max-w-7xl mx-auto px-6"></div>
   <div className="mb-10">
  <h1 className="text-5xl font-extrabold text-gray-900">
    Explore Products
  </h1>

  <p className="text-gray-500 mt-2">
    Discover premium products from ShopSphere
  </p>
</div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  </div>
);
}

export default Products;