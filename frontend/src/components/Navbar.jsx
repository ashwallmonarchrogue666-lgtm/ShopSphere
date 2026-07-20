// import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import {
  Search,
  ShoppingBag,
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";


const NAV_LINKS = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "Products",
    to: "/products",
  },
];


function getUserFromStorage() {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}



function CartBadge({ count }) {

  if (!count || count <= 0) return null;


  return (
    <AnimatePresence>
      <motion.span
        key={count}
        initial={{
          scale: 0,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 20,
        }}
        className="
          absolute
          -top-1
          -right-1
          min-w-[18px]
          h-[18px]
          px-1
          rounded-full
          bg-blue-600
          text-white
          text-[10px]
          font-bold
          flex
          items-center
          justify-center
        "
      >
        {count > 99 ? "99+" : count}
      </motion.span>
    </AnimatePresence>
  );
}




export default function Navbar({
  cartCount = 0,
  onSearch,
  onLogout,
}) {


  const navigate = useNavigate();


  const [scrolled, setScrolled] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [profileOpen, setProfileOpen] = useState(false);


  const [user, setUser] = useState(
    getUserFromStorage
  );


  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );



  const profileRef = useRef(null);

  const searchRef = useRef(null);



  const isLoggedIn =
    Boolean(token && user);


  const isAdmin =
    isLoggedIn &&
    user?.role === "admin";





  // Scroll shadow effect

  useEffect(() => {

    function handleScroll(){

      setScrolled(
        window.scrollY > 20
      );

    }


    window.addEventListener(
      "scroll",
      handleScroll
    );


    handleScroll();


    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );


  }, []);





  // Sync login state

  useEffect(() => {


    function syncAuth(){

      setToken(
        localStorage.getItem("token")
      );


      setUser(
        getUserFromStorage()
      );

    }



    window.addEventListener(
      "storage",
      syncAuth
    );


    return () =>
      window.removeEventListener(
        "storage",
        syncAuth
      );


  }, []);






  // Close profile dropdown

  useEffect(() => {


    function closeDropdown(e){

      if(
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ){

        setProfileOpen(false);

      }

    }


    document.addEventListener(
      "mousedown",
      closeDropdown
    );


    return () =>
      document.removeEventListener(
        "mousedown",
        closeDropdown
      );


  }, []);






  // Lock screen when mobile menu open

  useEffect(() => {

    document.body.style.overflow =
      mobileOpen ? "hidden" : "";


    return () => {

      document.body.style.overflow = "";

    };


  }, [mobileOpen]);







  // Search autofocus

  useEffect(() => {

    if(searchOpen){

      searchRef.current?.focus();

    }

  }, [searchOpen]);






  const handleLogout = useCallback(() => {


    localStorage.removeItem(
      "token"
    );


    localStorage.removeItem(
      "user"
    );


    setToken(null);

    setUser(null);

    setProfileOpen(false);

    setMobileOpen(false);



    onLogout?.();


    navigate("/login");



  },[
    navigate,
    onLogout
  ]);







  const handleSearch = useCallback(
    (e)=>{

      e.preventDefault();


      const value =
        searchQuery.trim();


      if(!value)
        return;


      onSearch?.(value);


    },
    [
      searchQuery,
      onSearch
    ]
  );




  const navClass = ({isActive}) =>

    `
    relative
    px-3
    py-2
    rounded-lg
    text-sm
    font-medium
    transition
    ${
      isActive
      ?
      "text-blue-600 bg-blue-50"
      :
      "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
    }
    `;

  return (

    <header
      className={`
        sticky
        top-0
        z-50
        w-full
        transition-all
        duration-300

        ${
          scrolled
          ?
          "bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200"
          :
          "bg-white border-b border-gray-100"
        }
      `}
    >


      <div
        className="
          max-w-7xl
          mx-auto
          h-16
          px-5
          flex
          items-center
          gap-6
        "
      >



        {/* LOGO */}

        <NavLink
          to="/"
          className="
            flex
            items-center
            gap-2
            shrink-0
          "
        >

          <div
            className="
              w-10
              h-10
              rounded-xl
              bg-blue-600
              text-white
              flex
              items-center
              justify-center
              font-bold
              text-xl
              shadow
            "
          >
            S
          </div>


          <span
            className="
              hidden
              sm:block
              text-xl
              font-bold
              text-gray-900
            "
          >

            Shop
            <span className="text-blue-600">
              Sphere
            </span>

          </span>


        </NavLink>





        {/* DESKTOP LINKS */}

        <nav
          className="
            hidden
            lg:flex
            items-center
            gap-2
          "
        >

          {NAV_LINKS.map((link)=>(

            <NavLink
              key={link.to}
              to={link.to}
              end
              className={navClass}
            >

              {link.label}

            </NavLink>

          ))}



          {
            isLoggedIn &&

            <NavLink
              to="/orders"
              className={navClass}
            >

              Orders

            </NavLink>

          }


        </nav>







        {/* SEARCH BAR */}

        <div
          className="
            hidden
            lg:flex
            flex-1
            justify-center
          "
        >

          <form
            onSubmit={handleSearch}
            className="
              relative
              w-full
              max-w-md
            "
          >

            <Search
              className="
                absolute
                left-3
                top-1/2
                -translate-y-1/2
                text-gray-400
              "
              size={18}
            />


            <input

              value={searchQuery}

              onChange={(e)=>
                setSearchQuery(
                  e.target.value
                )
              }

              placeholder="Search products..."

              className="
                w-full
                rounded-full
                border
                border-gray-200
                bg-gray-50
                py-2
                pl-10
                pr-4
                text-sm
                outline-none
                focus:bg-white
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
              "

            />


          </form>


        </div>







        {/* RIGHT SIDE */}

        <div
          className="
            ml-auto
            flex
            items-center
            gap-2
          "
        >





          {/* MOBILE SEARCH */}

          <button

            onClick={() =>
              setSearchOpen(
                !searchOpen
              )
            }

            className="
              lg:hidden
              w-10
              h-10
              rounded-full
              hover:bg-gray-100
              flex
              items-center
              justify-center
            "

          >

            <Search size={20}/>

          </button>







          {/* CART */}

          <NavLink

            to="/cart"

            className="
              relative
              w-10
              h-10
              rounded-full
              hover:bg-gray-100
              flex
              items-center
              justify-center
            "

          >

            <ShoppingBag
              size={21}
            />


            <CartBadge
              count={cartCount}
            />


          </NavLink>







          {/* USER AREA */}

          <div
            className="
              hidden
              lg:block
              relative
            "
            ref={profileRef}
          >


          {
            isLoggedIn ?


            <>

            <button

              onClick={() =>
                setProfileOpen(
                  !profileOpen
                )
              }

              className="
                flex
                items-center
                gap-2
                border
                border-gray-200
                rounded-full
                px-3
                py-1.5
                hover:bg-gray-50
              "

            >


              <span
                className="
                  w-8
                  h-8
                  rounded-full
                  bg-blue-600
                  text-white
                  flex
                  items-center
                  justify-center
                  font-bold
                "
              >

                {
                  user?.name
                  ?
                  user.name[0].toUpperCase()
                  :
                  <User size={16}/>
                }

              </span>


              <span
                className="
                  max-w-[100px]
                  truncate
                  text-sm
                  font-medium
                "
              >

                {user?.name}

              </span>


              <ChevronDown
                size={16}
              />


            </button>





            <AnimatePresence>

            {
              profileOpen &&

              <motion.div

                initial={{
                  opacity:0,
                  y:-10
                }}

                animate={{
                  opacity:1,
                  y:0
                }}

                exit={{
                  opacity:0,
                  y:-10
                }}

                className="
                  absolute
                  right-0
                  mt-3
                  w-56
                  bg-white
                  border
                  rounded-2xl
                  shadow-xl
                  p-2
                "

              >


                <div
                  className="
                    px-3
                    py-2
                  "
                >

                  <p className="font-semibold">
                    {user?.name}
                  </p>


                  <p
                    className="
                      text-xs
                      text-gray-500
                    "
                  >
                    {user?.email}
                  </p>


                </div>




                <NavLink

                  to="/orders"

                  className="
                    block
                    px-3
                    py-2
                    rounded-lg
                    hover:bg-gray-50
                    text-sm
                  "

                >

                  Orders

                </NavLink>




                {
                  isAdmin &&

                  <button

                    onClick={() =>
                      navigate(
                        "/admin/products"
                      )
                    }

                    className="
                      w-full
                      text-left
                      px-3
                      py-2
                      rounded-lg
                      hover:bg-gray-50
                      text-sm
                    "

                  >

                    Admin Dashboard

                  </button>

                }





                <button

                  onClick={handleLogout}

                  className="
                    w-full
                    text-left
                    px-3
                    py-2
                    rounded-lg
                    text-red-600
                    hover:bg-red-50
                    text-sm
                  "

                >

                  Logout

                </button>



              </motion.div>

            }

            </AnimatePresence>



            </>


            :


            <div
              className="
                flex
                gap-2
              "
            >

              <NavLink

                to="/login"

                className="
                  px-4
                  py-2
                  text-sm
                  text-gray-600
                "

              >

                Login

              </NavLink>


              <NavLink

                to="/register"

                className="
                  px-4
                  py-2
                  bg-blue-600
                  text-white
                  rounded-full
                  text-sm
                "

              >

                Register

              </NavLink>


            </div>


          }


          </div>





          {/* MOBILE MENU BUTTON */}

          <button

            onClick={() =>
              setMobileOpen(
                !mobileOpen
              )
            }

            className="
              lg:hidden
              w-10
              h-10
              rounded-full
              hover:bg-gray-100
              flex
              items-center
              justify-center
            "

          >

            {
              mobileOpen
              ?
              <X/>
              :
              <Menu/>
            }

          </button>


        </div>


      </div>
      {/* MOBILE SEARCH */}

      <AnimatePresence>

        {
          searchOpen &&

          <motion.div

            initial={{
              height:0,
              opacity:0
            }}

            animate={{
              height:"auto",
              opacity:1
            }}

            exit={{
              height:0,
              opacity:0
            }}

            className="
              lg:hidden
              border-t
              border-gray-100
              bg-white
              overflow-hidden
            "

          >

            <form
              onSubmit={handleSearch}
              className="
                px-5
                py-3
                relative
              "
            >

              <Search
                size={18}
                className="
                  absolute
                  left-8
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />


              <input

                ref={searchRef}

                value={searchQuery}

                onChange={(e)=>
                  setSearchQuery(
                    e.target.value
                  )
                }

                placeholder="Search products..."

                className="
                  w-full
                  rounded-full
                  border
                  border-gray-200
                  bg-gray-50
                  py-2.5
                  pl-10
                  pr-4
                  outline-none
                  focus:border-blue-500
                "

              />


            </form>


          </motion.div>

        }


      </AnimatePresence>








      {/* MOBILE MENU */}


      <AnimatePresence>


      {
        mobileOpen &&


        <motion.div

          initial={{
            height:0,
            opacity:0
          }}

          animate={{
            height:"auto",
            opacity:1
          }}

          exit={{
            height:0,
            opacity:0
          }}

          className="
            lg:hidden
            border-t
            border-gray-100
            bg-white
            overflow-hidden
          "

        >



          <nav
            className="
              px-5
              py-5
              flex
              flex-col
              gap-2
            "
          >



            {
              NAV_LINKS.map((link)=>(


                <NavLink

                  key={link.to}

                  to={link.to}

                  onClick={() =>
                    setMobileOpen(false)
                  }

                  className={({isActive}) =>

                    `
                    px-4
                    py-3
                    rounded-xl
                    font-medium
                    transition

                    ${
                      isActive
                      ?
                      "bg-blue-50 text-blue-600"
                      :
                      "text-gray-700 hover:bg-gray-50"
                    }

                    `

                  }

                >

                  {link.label}


                </NavLink>


              ))

            }







            {
              isLoggedIn &&


              <NavLink

                to="/orders"

                onClick={() =>
                  setMobileOpen(false)
                }

                className="
                  px-4
                  py-3
                  rounded-xl
                  text-gray-700
                  hover:bg-gray-50
                "

              >

                Orders


              </NavLink>


            }
            <div
              className="
                border-t
                border-gray-100
                my-3
              "
            />
            {
              isLoggedIn ?


              <>


                <div
                  className="
                    flex
                    items-center
                    gap-3
                    px-3
                    py-2
                  "
                >

                  <div
                    className="
                      w-10
                      h-10
                      rounded-full
                      bg-blue-600
                      text-white
                      flex
                      items-center
                      justify-center
                      font-bold
                    "
                  >

                    {
                      user?.name
                      ?
                      user.name[0].toUpperCase()
                      :
                      <User size={18}/>
                    }


                  </div>


                  <div>

                    <p
                      className="
                        font-semibold
                        text-sm
                      "
                    >

                      {user?.name}

                    </p>


                    <p
                      className="
                        text-xs
                        text-gray-500
                      "
                    >

                      {user?.email}

                    </p>


                  </div>


                </div>
                {
                  isAdmin &&


                  <button

                    onClick={() => {

                      navigate(
                        "/admin/products"
                      );

                      setMobileOpen(false);

                    }}


                    className="
                      text-left
                      px-4
                      py-3
                      rounded-xl
                      hover:bg-gray-50
                      flex
                      items-center
                      gap-2
                    "

                  >

                    <LayoutDashboard
                      size={18}
                    />

                    Admin Dashboard


                  </button>


                }







                <button

                  onClick={handleLogout}

                  className="
                    flex
                    items-center
                    gap-2
                    text-left
                    px-4
                    py-3
                    rounded-xl
                    text-red-600
                    hover:bg-red-50
                  "

                >

                  <LogOut
                    size={18}
                  />

                  Logout


                </button>



              </>
              :
              <div
                className="
                  flex
                  flex-col
                  gap-3
                "
              >
                <NavLink

                  to="/login"

                  onClick={() =>
                    setMobileOpen(false)
                  }

                  className="
                    text-center
                    border
                    border-gray-200
                    rounded-xl
                    py-3
                  "

                >
                  Login
                </NavLink>
                <NavLink

                  to="/register"

                  onClick={() =>
                    setMobileOpen(false)
                  }

                  className="
                    text-center
                    bg-blue-600
                    text-white
                    rounded-xl
                    py-3
                  "

                >

                  Register


                </NavLink>



              </div>



            }



          </nav>



        </motion.div>


      }
      </AnimatePresence>
    </header>
  );
}
