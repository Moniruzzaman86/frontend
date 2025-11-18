import { Link } from "react-router-dom";
import MegaMenu from "./Megamenu";
import { ShoppingCart, Package, User } from "lucide-react";
import LogoImage from "./../../../public/images/logo.png"
import { useCart } from "../../context/CartContext";
import { useAuthContext } from "../../context/AuthContext";
import { IMAGE_URL } from "../../assets/api/Api";


export default function Navbar() {

      const { totalItems } = useCart()
      const { user, logout } = useAuthContext()
  
  return (
    <>
      {/* Header Wrapper */}
      <header className="bg-white shadow-sm">
        {/* Top Bar */}
        <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full flex flex-wrap items-center justify-between gap-4">
          {/* Logo */}
            <Link to="/" >
            <div className="flex items-center space-x-2 flex-shrink-0">
            <img src={LogoImage} alt="Logo" className="h-10 w-auto" />
            <span className="text-xl sm:text-2xl font-bold text-[#ff0000]">
              CLICK
            </span>
            <span className="text-xl sm:text-2xl font-bold text-gray-800">
              MART™
            </span>
          </div>
            </Link>
            {/* Search Bar */}
          <div className="flex-1 min-w-[200px] max-w-xl w-full order-3 sm:order-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Products, Brands and more..."
                className="w-full border border-red-300 rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-600">
                🔍
              </button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4 sm:space-x-6 bg-white text-red-500 px-4 sm:px-6 py-4 order-2 sm:order-3">
            {/* Cart */}
            <Link to="/cart" >
            <button className="relative p-2 sm:p-3 rounded-full bg-red-500/10 hover:bg-red-500/20 transition">
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
              {/* Badge */}
              <span className="absolute -top-1 -right-1 bg-[#ff0000] text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                {totalItems}
              </span>
            </button>
            </Link>

            {/* Orders */}
            <Link to={user?.user_name ? '/account/my-orders' : "/user/login"} >
            <button className="hidden sm:flex items-center space-x-2 border-l border-red-500 pl-4">
              <div className="p-2 rounded-full bg-red-500/10">
                <Package className="w-5 h-5 text-red-500" />
              </div>
              <span className="text-sm font-semibold leading-tight">
                Orders
                <br />
                &amp; More
              </span>
            </button>
            </Link>

            {/* Login */}
            <Link to={user?.user_name ? "/account/user-information" : "/user/login"} >
            <button className="hidden sm:flex items-center space-x-2 border-l border-red-500 pl-4">
              
              {user?.avatar ? (
                                          <img style={{height: 35, width: 35, borderRadius: 20}} src={`${IMAGE_URL}${user?.avatar}`} alt={user.user_name} />
                                      ) : (
              <div className="p-2 rounded-full bg-red-500/10">
                <User className="w-5 h-5 text-red-500" />
              </div>)}
              <span className="text-sm font-semibold leading-tight text-left">
              {user?.user_name ?
                  <>Hello, 
                  <br />
                  {user?.user_name}</>
                :
                  <span className="text-bold">Login</span>
                }
              </span>
            </button>
            </Link>
            </div>
        </div>
        <MegaMenu />
      </header>
    </>
  );
}
