import {useEffect,useState} from "react";
import {getProducts} from "../services/api";
import ProductCard from "./ProductCard";


function FeaturedProducts(){

const [products,setProducts]=useState([]);


useEffect(()=>{

async function load(){

const data=await getProducts();

setProducts(data.slice(0,4));

}

load();

},[]);



return(

<section className="bg-gray-100 py-16">


<h2 className="
text-4xl
font-bold
text-center
mb-10
">

Featured Products

</h2>



<div className="
max-w-7xl
mx-auto
grid
md:grid-cols-4
gap-6
px-6
">


{
products.map(product=>(

<ProductCard
key={product.id}
product={product}
/>

))
}


</div>


</section>

)

}


export default FeaturedProducts;