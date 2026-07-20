import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingCart,
  Star,
  ArrowLeft,
  Check,
} from "lucide-react";
import { toast } from "react-hot-toast";

import {
  getProductById,
  addToCart,
} from "../services/Api";


function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);


  useEffect(() => {

    async function fetchProduct(){

      try {

        const data = await getProductById(id);

        setProduct(data);

      } catch(error){

        toast.error(error.message);

      } finally {

        setLoading(false);

      }

    }

    fetchProduct();

  },[id]);



  async function handleAddToCart(){

    try {

      await addToCart(product.id, quantity);

      toast.success(
        `${product.name} added to cart`
      );


    } catch(error){

      toast.error(error.message);

    }

  }



  if(loading){

    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">
          Loading product...
        </p>
      </div>
    );

  }



  if(!product){

    return(
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">
          Product not found
        </h2>
      </div>
    );

  }



  const discount =
    product.original_price
    ?
    Math.round(
      ((product.original_price - product.price)
      /
      product.original_price)
      *100
    )
    :
    null;



return (

<div className="bg-gray-50 min-h-screen py-10">


<div className="max-w-7xl mx-auto px-6">


<Link
to="/products"
className="
inline-flex
items-center
gap-2
text-blue-600
font-semibold
mb-8
hover:underline
"
>

<ArrowLeft size={18}/>

Back to Products

</Link>




<div
className="
bg-white
rounded-3xl
shadow-lg
border
grid
md:grid-cols-2
gap-10
p-8
"
>


{/* IMAGE */}

<div
className="
bg-gray-100
rounded-3xl
flex
items-center
justify-center
h-[450px]
relative
"
>


{
product.bestseller && (

<span
className="
absolute
top-5
left-5
bg-orange-500
text-white
px-4
py-2
rounded-full
text-sm
font-bold
"
>
Best Seller
</span>

)
}


<img

src={
product.image
?
`/images/${product.image}`
:
"https://placehold.co/600x400"
}

alt={product.name}

className="
max-h-full
max-w-full
object-contain
p-8
hover:scale-105
transition
duration-500
"

/>


</div>





{/* DETAILS */}


<div className="flex flex-col justify-center">


<span
className="
w-fit
bg-blue-100
text-blue-700
px-4
py-2
rounded-full
text-sm
font-semibold
"
>
{product.category}
</span>




<h1
className="
text-4xl
md:text-5xl
font-black
mt-5
text-gray-900
"
>
{product.name}
</h1>





<div
className="
flex
items-center
gap-2
mt-4
"
>


<div className="flex">

{
[1,2,3,4,5].map(
(star)=>(

<Star

key={star}

size={18}

className="
fill-yellow-400
text-yellow-400
"

/>

))
}

</div>


<span className="text-gray-500">

{product.rating || "4.8"}

({product.reviews || 120} reviews)

</span>


</div>





<p
className="
text-gray-600
mt-6
leading-relaxed
"
>

{product.description}

</p>





<div className="mt-6 flex items-center gap-4">


<h2
className="
text-4xl
font-black
text-blue-600
"
>

₹{product.price}

</h2>


{
discount && (

<span
className="
bg-green-100
text-green-700
px-3
py-1
rounded-full
font-bold
"
>
{discount}% OFF
</span>

)
}


</div>





{
product.original_price && (

<p
className="
text-gray-400
line-through
text-lg
"
>
₹{product.original_price}
</p>

)

}






<div
className="
mt-5
"
>

{
product.stock > 0 ?

(
<span
className="
inline-flex
items-center
gap-2
bg-green-100
text-green-700
px-4
py-2
rounded-full
font-semibold
"
>

<Check size={16}/>

In Stock ({product.stock})

</span>
)

:

(
<span
className="
bg-red-100
text-red-700
px-4
py-2
rounded-full
font-semibold
"
>
Out of Stock
</span>
)

}

</div>






<div
className="
flex
items-center
gap-5
mt-8
"
>


<div
className="
flex
items-center
border
rounded-xl
overflow-hidden
"
>

<button

className="px-5 py-3"

onClick={()=>setQuantity(
q=>Math.max(1,q-1)
)}

>
-
</button>


<span
className="
px-5
font-bold
"
>
{quantity}
</span>


<button

className="px-5 py-3"

onClick={()=>setQuantity(
q=>Math.min(product.stock,q+1)
)}

>
+
</button>


</div>





<button

disabled={product.stock===0}

onClick={handleAddToCart}

className="
flex
items-center
gap-3
bg-blue-600
hover:bg-blue-700
text-white
px-8
py-4
rounded-xl
font-bold
transition
disabled:bg-gray-400
"

>


<ShoppingCart size={22}/>

Add To Cart


</button>


</div>



</div>



</div>


</div>


</div>

);


}


export default ProductDetails;