import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useEffect, useState } from "react";
import { TbCurrencyTaka } from "react-icons/tb";
import { IMAGE_URL } from "../../assets/api/Api";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const { addItem, cart } = useCart();

  const [addTOCart, setAddTOCart] = useState(false);

  const handleAddToCart = () => {
    addItem({ ...product, quantity: 1 });
    setAddTOCart(!addTOCart);
  };

  useEffect(() => {
    if (cart?.find((ele) => ele.id === product?.id)) {
      setAddTOCart(true);
    }
  }, []);

  return (
    <div
      className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition"
      style={{ cursor: "pointer" }}
    >
      {/* Image Section */}
      <Link to={`/product/${product?.product_slug}`}>
        <div className="relative">
          <img
            src={IMAGE_URL + product?.product_image}
            alt="Product"
            className="w-full h-40 object-cover"
          />
          {/* Discount Chip */}
          {product?.product_percentage && (
            <span className="absolute top-2 left-2 bg-[#ff0000] text-white text-xs font-bold px-2 py-1 rounded-xl">
              -{product?.product_percentage}%
            </span>
          )}
        </div>
      </Link>
      {/* Info Section */}
      <div className="p-3 sm:p-4 space-y-2">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-1">
          {product?.product_name}
        </h3>

        {!product?.is_pre_order && (
          <div className="flex items-center space-x-2">
            <span className="text-base sm:text-lg font-bold text-[#ff0000]">
              ৳ {product?.product_price}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 line-through">
              ৳ {product?.final_price}
            </span>
          </div>
        )}

        {/* Review + Add Cart */}
        <div className="flex items-center justify-between mt-2">
          {/* Reviews */}
          <div className="flex items-center text-[#ff0000]">
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <Star key={starIndex} className="w-4 h-4 fill-current" />
            ))}
          </div>

          {product?.is_pre_order ? (
            <Link to={`/product/${product?.product_slug}`}>
              <button
                className={`flex items-center space-x-1 ${
                  "bg-black"
                } text-white text-xs px-2 sm:px-3 py-1 rounded hover:bg-[#ff0000] transition`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">
                  Pre Order
                </span>
              </button>
            </Link>
          ) : (
            <button
              onClick={handleAddToCart}
              className={`flex items-center space-x-1 ${
                addTOCart ? "bg-[#ff0000]" : "bg-black"
              } text-white text-xs px-2 sm:px-3 py-1 rounded hover:bg-[#ff0000] transition`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">
                {addTOCart ? "Added" : "Add"}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
