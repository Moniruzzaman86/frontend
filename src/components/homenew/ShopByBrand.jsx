import { useContext, useEffect, useState } from "react";
import { AllBrand } from "../../context/BrandsContext";
import Carousel from "react-multi-carousel";
import { IMAGE_URL } from "../../assets/api/Api";
import ProductCard from "./ProductCard";
import axo from "../../assets/axios/Axios";

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 20,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 8,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 6,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 4,
  },
};

const responsiveProduct = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 10,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 6,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 4,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 2,
  },
};

const ShopByBrand = ({}) => {
  const brands = useContext(AllBrand);

  const [selectedBrand, setSelectedBrand] = useState("all");
  const [products, setProducts] = useState([]);

  const loadProduct = async () => {
    // Load products for selectedBrand
    const res = await axo.get(`product/brand/${selectedBrand}/limit/100`);
    if(res?.data){
      setProducts(res.data)
    }
  }

  useEffect(() => {

    loadProduct()

  }, [selectedBrand])

  console.log('brnahs', brands, products,selectedBrand)

  return (
    <section className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full my-10">
      <div className="bg-[#fbfbfa]  p-[15px] rounded-lg ">
        <h1 className="text-3xl text-center mt-5 mb-3">
          Explore Popular Brands
        </h1>
        <div className="mb-6 flex flex-row items-center justify-between" >
          <div style={{width:'80%'}} >
        {brands?.length > 0 && (
            <Carousel
              responsive={responsive}
              infinite
              draggable
            >
              <div
                  className={` flex items-center gap-2 mx-3 px-3 my-3 transition-transform transform hover:scale-105 my-10 border-b-2  ${"all" == selectedBrand ? "border-[#FF0000]" : "border-gray"}`}
                  onClick={() => setSelectedBrand("all")}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={`${IMAGE_URL}`}
                    alt={"All"}
                    style={{ height: 30, width: 30 }}
                    className="w-32 h-32 object-cover rounded-full "
                  />
                  <h1 className="text-1xl text-center">ALL</h1>
                </div>
              {brands?.map((ele, index) => (
                <div
                  className={` flex flex-row items-center gap-2 mx-3 px-3 my-3 transition-transform transform hover:scale-105 my-10 border-b-2  ${ele.id == selectedBrand ? "border-[#FF0000]" : "border-gray"}`}
                  key={index}
                  onClick={() => setSelectedBrand(ele?.id)}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={`${IMAGE_URL}${ele.brand_image}`}
                    alt={ele.brand_name}
                    style={{ height: 30, width: 30 }}
                    className="w-32 h-32 object-cover rounded-full "
                  />
                  <h1 className="text-1xl text-center">{ele?.brand_name}</h1>
                </div>
              ))}
            </Carousel>
          )}
        </div>
        <h1 style={{color:"#ff0000",textAlign:'right'}} >SEE MORE</h1>
        </div>

        <Carousel responsive={responsiveProduct} infinite autoPlay draggable>
          {products.map((item, i) => (
            <div className="mx-2">
              <ProductCard product={item} key={i} />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default ShopByBrand;
