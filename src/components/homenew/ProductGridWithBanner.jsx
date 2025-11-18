import { FC, useEffect, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard"; // your existing card
import axo from "../../assets/axios/Axios";
import { API_URL } from "../../assets/api/Api";

const retrieveProducts = async (catId) => {
  const response = await axo.get(`${API_URL}product/category/${catId}/limit/8`);
  return response.data;
};

const ProductsWithBanner = ({
  title,
  bannerPosition = "right",
  catId,
  bannerImage,
}) => {
  const [products, Setproducts] = useState([]);

  const LoadData = async (catId) => {
    Setproducts(await retrieveProducts(catId));
  };

  useEffect(() => {
    LoadData(catId);
  }, []);

  const Banner = () => {
    return (
      <div className="col-span-1">
        <img
          src={
            bannerImage ||
            "https://images.unsplash.com/photo-1579546928937-641f7ac9bced?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFubmVyJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D"
          }
          alt="Banner"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
    );
  };

  return (
    <section className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full my-10">
      <div className="bg-[#fbfbfa]  p-[15px] rounded-lg ">
        {/* 🔥 Top Section */}
        <div className="flex items-center justify-between mb-6">
          <h1 class="text-4xl font-bold bg-gradient-to-r from-red-500 via-orange-400 to-purple-600 bg-clip-text text-transparent">
            {title || "🔥 Flash Sale"}
          </h1>

          {/* Right: Arrow Button */}
          <button className="bg-black text-white rounded-full p-3 hover:bg-[#ff0000] transition">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-6 gap-4">
          {bannerPosition == "left" && <Banner />}

          {/* Products Section */}
          <div className="col-span-5 grid grid-cols-5 gap-4">
            {(products || []).slice(0, 10).map((item, idx) => (
              <ProductCard key={idx} product={item} />
            ))}
          </div>

          {/* Banner Section */}

          {bannerPosition == "right" && <Banner />}
        </div>
      </div>
    </section>
  );
};

export default ProductsWithBanner;
