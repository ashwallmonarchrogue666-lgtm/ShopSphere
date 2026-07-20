import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-gray-100">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="
        bg-white
        rounded-3xl
        shadow-lg
        p-10
        grid
        lg:grid-cols-2
        gap-10
        items-center
        ">


          <div>

            <span className="
            bg-blue-100
            text-blue-700
            px-4
            py-2
            rounded-full
            font-semibold
            ">
              🚀 New Tech Collection
            </span>


            <h1 className="
            text-5xl
            font-extrabold
            mt-6
            text-gray-900
            ">

              Everything You Need,
              <span className="text-blue-600">
                {" "}Delivered Faster

              </span>

            </h1>


            <p className="
            text-gray-600
            text-lg
            mt-5
            ">
              Shop smartphones, laptops, accessories and premium gadgets
              at the best prices.
            </p>



            <div className="flex gap-4 mt-8">


              <Link
              to="/products"
              className="
              bg-blue-600
              text-white
              px-8
              py-4
              rounded-xl
              font-bold
              hover:bg-blue-700
              ">
                Shop Now
              </Link>


              <Link
              to="/products"
              className="
              border
              px-8
              py-4
              rounded-xl
              font-bold
              hover:bg-gray-100
              ">
                Explore
              </Link>


            </div>


          </div>



          <div className="
          bg-gradient-to-br
          from-blue-600
          to-indigo-800
          rounded-3xl
          p-8
          ">


            <img

            src="/images/iphone16pro.jpg"

            className="
            w-full
            h-[400px]
            object-contain
            "
            />

          </div>


        </div>

      </div>

    </section>
  );
}

export default Hero;