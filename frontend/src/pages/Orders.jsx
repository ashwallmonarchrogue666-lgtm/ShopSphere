import { useEffect, useState } from "react";
import { getOrders } from "../services/Api";
import { Package, CalendarDays } from "lucide-react";


function Orders() {

  const [orders,setOrders] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");



  useEffect(()=>{

    async function fetchOrders(){

      try{

        const data = await getOrders();

        setOrders(data);

      }
      catch(err){

        setError(err.message);

      }
      finally{

        setLoading(false);

      }

    }


    fetchOrders();


  },[]);





  if(loading){

    return(

      <div className="min-h-screen flex items-center justify-center">

        <p className="text-xl text-gray-500">
          Loading Orders...
        </p>

      </div>

    );

  }





  if(error){

    return(

      <div className="p-10 text-center text-red-600">

        {error}

      </div>

    );

  }





  return(

    <div className="min-h-screen bg-gray-50 py-12">


      <div className="max-w-6xl mx-auto px-6">


        <h1 className="
        text-4xl
        font-extrabold
        mb-10
        ">

          My Orders

        </h1>





        {
          orders.length === 0 ?

          (

            <div className="
            bg-white
            rounded-3xl
            p-12
            text-center
            shadow-sm
            ">


              <Package
                size={50}
                className="mx-auto text-gray-400"
              />


              <h2 className="
              text-2xl
              font-bold
              mt-5
              ">

                No orders yet

              </h2>


              <p className="text-gray-500 mt-2">

                Your placed orders will appear here.

              </p>


            </div>

          )


          :


          (

            <div className="space-y-6">


              {
                orders.map((order)=>(


                  <div

                  key={order.id}

                  className="
                  bg-white
                  rounded-3xl
                  border
                  border-gray-100
                  shadow-sm
                  p-6
                  hover:shadow-lg
                  transition
                  "

                  >



                    <div className="
                    flex
                    justify-between
                    items-start
                    flex-wrap
                    gap-4
                    ">



                      <div>


                        <h2 className="
                        text-2xl
                        font-bold
                        ">

                          Order #{order.id}

                        </h2>


                        <div className="
                        flex
                        items-center
                        gap-2
                        text-gray-500
                        mt-3
                        ">

                          <CalendarDays size={18}/>


                          {
                            new Date(
                              order.created_at
                            ).toLocaleDateString()
                          }

                        </div>


                      </div>





                      <span className="
                      bg-yellow-100
                      text-yellow-700
                      px-4
                      py-2
                      rounded-full
                      font-semibold
                      ">

                        {order.status}

                      </span>



                    </div>





                    <div className="
                    border-t
                    mt-6
                    pt-6
                    flex
                    justify-between
                    items-center
                    ">


                      <span className="
                      text-gray-600
                      ">

                        Total Amount

                      </span>



                      <span className="
                      text-3xl
                      font-extrabold
                      text-blue-600
                      ">

                        ₹
                        {
                          Number(
                            order.total_amount
                          ).toLocaleString()
                        }

                      </span>


                    </div>



                  </div>


                ))
              }


            </div>

          )

        }


      </div>


    </div>


  );


}


export default Orders;