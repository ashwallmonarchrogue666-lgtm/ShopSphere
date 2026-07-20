import { useEffect, useState } from "react";
import {
  getCart,
  updateCartQuantity,
  removeCartItem,
  checkout,
} from "../services/Api";

import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";


function Cart() {

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,setError] = useState("");



  async function fetchCart(){

    try{

      const data = await getCart();

      setCartItems(data);

    }
    catch(err){

      setError(err.message);

    }
    finally{

      setLoading(false);

    }

  }



  useEffect(()=>{

    fetchCart();

  },[]);





  async function increaseQuantity(item){

    await updateCartQuantity(
      item.id,
      item.quantity + 1
    );

    fetchCart();

  }




  async function decreaseQuantity(item){

    if(item.quantity <= 1)
      return;


    await updateCartQuantity(
      item.id,
      item.quantity - 1
    );


    fetchCart();

  }





  async function removeItem(id){

    await removeCartItem(id);

    fetchCart();

  }





  async function handleCheckout(){

    try{

      const data = await checkout();

      alert(
        `Order placed successfully!\nOrder ID: ${data.orderId}`
      );

      fetchCart();

    }
    catch(error){

      alert(error.message);

    }

  }




  const total = cartItems.reduce(
    (sum,item)=>
      sum + Number(item.price) * item.quantity,
    0
  );





  if(loading){

    return(
      <div className="p-10 text-center">
        Loading cart...
      </div>
    );

  }




  if(error){

    return(
      <div className="p-10 text-red-600">
        {error}
      </div>
    );

  }





  return (

    <div className="min-h-screen bg-gray-50 py-12">


      <div className="max-w-7xl mx-auto px-6">


        <h1 className="text-4xl font-extrabold mb-10">
          Shopping Cart
        </h1>



        {
          cartItems.length === 0 ?

          (

            <div className="
            bg-white
            rounded-3xl
            p-12
            text-center
            shadow-sm
            ">

              <ShoppingBag
                size={50}
                className="mx-auto text-gray-400"
              />

              <h2 className="text-2xl font-bold mt-4">
                Your cart is empty
              </h2>

            </div>

          )

          :

          (

          <div className="grid lg:grid-cols-3 gap-8">


            {/* Cart Items */}

            <div className="lg:col-span-2 space-y-5">


            {
              cartItems.map(item=>(


              <div
              key={item.id}
              className="
              bg-white
              rounded-3xl
              p-5
              shadow-sm
              border
              border-gray-100
              flex
              items-center
              gap-6
              "
              >



                <img

                src={`/images/${item.image}`}

                alt={item.name}

                className="
                w-32
                h-32
                object-cover
                rounded-2xl
                bg-gray-100
                "

                />




                <div className="flex-1">


                  <h2 className="
                  text-xl
                  font-bold
                  ">
                    {item.name}
                  </h2>



                  <p className="
                  text-blue-600
                  font-bold
                  text-lg
                  mt-2
                  ">
                    ₹{Number(item.price).toLocaleString()}
                  </p>




                  <div className="
                  flex
                  items-center
                  gap-4
                  mt-5
                  ">


                    <button

                    onClick={()=>
                      decreaseQuantity(item)
                    }

                    className="
                    p-2
                    rounded-lg
                    bg-gray-100
                    hover:bg-gray-200
                    "
                    >

                      <Minus size={16}/>

                    </button>




                    <span className="
                    font-bold
                    ">
                      {item.quantity}
                    </span>




                    <button

                    onClick={()=>
                      increaseQuantity(item)
                    }

                    className="
                    p-2
                    rounded-lg
                    bg-gray-100
                    hover:bg-gray-200
                    "
                    >

                      <Plus size={16}/>

                    </button>


                  </div>


                </div>





                <div className="text-right">


                  <p className="
                  text-xl
                  font-bold
                  ">
                    ₹{(
                      Number(item.price)
                      *
                      item.quantity
                    ).toLocaleString()}
                  </p>




                  <button

                  onClick={()=>
                    removeItem(item.id)
                  }

                  className="
                  mt-5
                  text-red-600
                  hover:text-red-700
                  "
                  >

                    <Trash2 size={22}/>

                  </button>


                </div>



              </div>


              ))

            }


            </div>






            {/* Summary */}


            <div
            className="
            bg-white
            rounded-3xl
            shadow-sm
            border
            border-gray-100
            p-8
            h-fit
            "
            >

              <h2 className="
              text-2xl
              font-bold
              mb-6
              ">
                Order Summary
              </h2>



              <div className="
              flex
              justify-between
              mb-4
              text-gray-600
              ">

                <span>
                  Subtotal
                </span>

                <span>
                  ₹{total.toLocaleString()}
                </span>

              </div>



              <div className="
              flex
              justify-between
              mb-6
              text-gray-600
              ">

                <span>
                  Shipping
                </span>

                <span className="text-green-600">
                  Free
                </span>

              </div>




              <hr/>




              <div className="
              flex
              justify-between
              text-xl
              font-bold
              mt-6
              ">

                <span>
                  Total
                </span>


                <span className="text-blue-600">
                  ₹{total.toLocaleString()}
                </span>


              </div>




              <button

              onClick={handleCheckout}

              className="
              w-full
              mt-8
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-4
              rounded-xl
              font-bold
              transition
              "

              >

                Proceed Checkout

              </button>


            </div>



          </div>

          )

        }



      </div>


    </div>

  );

}


export default Cart;