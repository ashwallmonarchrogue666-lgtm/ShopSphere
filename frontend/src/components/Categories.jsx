import { useNavigate } from "react-router-dom";

function Categories() {

  const navigate = useNavigate();


  const categories = [
    {
      name: "Mobiles",
      icon: "📱",
      description: "Latest smartphones & flagship devices",
      color: "from-blue-500 to-blue-700"
    },
    {
      name: "Laptops",
      icon: "💻",
      description: "Powerful laptops for work & gaming",
      color: "from-purple-500 to-purple-700"
    },
    {
      name: "Accessories",
      icon: "🎧",
      description: "Premium tech accessories",
      color: "from-green-500 to-green-700"
    },
    {
      name: "Gaming",
      icon: "🎮",
      description: "Gaming gear & devices",
      color: "from-orange-500 to-orange-700"
    }
  ];


  function handleCategoryClick(category){

    navigate(`/products?category=${category}`);

  }



  return (

    <section className="py-16 bg-gray-50">


      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center mb-10">

          <h2 className="
          text-4xl
          font-extrabold
          text-gray-900
          ">
            Shop By Category
          </h2>


          <p className="
          text-gray-600
          mt-3
          ">
            Explore products made for every lifestyle
          </p>

        </div>




        <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-6
        ">


          {
            categories.map((category)=>(


              <div

              key={category.name}

              onClick={() =>
                handleCategoryClick(category.name)
              }

              className="
              cursor-pointer
              group
              bg-white
              rounded-3xl
              overflow-hidden
              shadow-sm
              hover:shadow-2xl
              transition-all
              duration-300
              hover:-translate-y-2
              ">


                <div
                className={`
                h-36
                bg-gradient-to-br
                ${category.color}
                flex
                items-center
                justify-center
                `}
                >

                  <span className="
                  text-7xl
                  group-hover:scale-110
                  transition
                  duration-300
                  ">
                    {category.icon}
                  </span>


                </div>




                <div className="p-6">


                  <h3 className="
                  text-xl
                  font-bold
                  text-gray-900
                  ">
                    {category.name}
                  </h3>



                  <p className="
                  text-gray-500
                  text-sm
                  mt-2
                  ">
                    {category.description}
                  </p>



                  <button

                  className="
                  mt-5
                  text-blue-600
                  font-semibold
                  group-hover:underline
                  "
                  >

                    Explore →
                    
                  </button>


                </div>



              </div>


            ))
          }


        </div>


      </div>


    </section>

  );

}


export default Categories;