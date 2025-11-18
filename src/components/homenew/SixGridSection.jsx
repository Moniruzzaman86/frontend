import { useContext } from "react";
import { AllBrand } from "../../context/BrandsContext";
import Carousel from "react-multi-carousel";
import { IMAGE_URL } from "../../assets/api/Api";
import ProductCard from "./ProductCard";

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 1,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};



const carouselItems = [
  { id: 1, img: "https://dkn54n3f2em71.cloudfront.net/banner/1717938037956718958.jpeg", title: "Slide 1" },
  { id: 2, img: "https://dkn54n3f2em71.cloudfront.net/banner/1717938037956718958.jpeg", title: "Slide 2" },
  { id: 3, img: "https://dkn54n3f2em71.cloudfront.net/banner/1717938037956718958.jpeg", title: "Slide 3" },
];



const SixGridSection = ({}) => {
  const brands = useContext(AllBrand);

  return (
    <section className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full my-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
      {/* Top-left (title + description) */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col justify-center" style={{backgroundColor:"rgb(254 241 231/var(--tw-bg-opacity,1))"}}>
          <h2 className="text-2xl font-bold mb-2">
            Bangladesh’s Trusted Tech Store
          </h2>
          <p className="text-gray-600">
            Explore the latest gadgets, smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
          </p>
        </div>

        {/* Top-middle (carousel) */}
        <div className="bg-white shadow rounded-xl overflow-hidden">
          <Carousel
                      responsive={responsive}
                      infinite
                      autoPlay
                      draggable
                    >
            {carouselItems.map((item) => (
              <div key={item.id} className="flex justify-center items-center">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover max-h-[400px]"
                  />
              </div>
            ))}
          </Carousel>
        </div>

        {/* Top-right (normal card) */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col justify-center" style={{backgroundColor:"rgb(238 242 246/var(--tw-bg-opacity,1))"}} >
          <h2 className="text-2xl font-bold mb-2">
            Bangladesh’s Trusted Tech Store
          </h2>
          <p className="text-gray-600">
            Explore the latest gadgets, smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 flex flex-col justify-center" style={{backgroundColor:"rgb(254 241 231/var(--tw-bg-opacity,1))"}}>
          <h2 className="text-2xl font-bold mb-2">
            Bangladesh’s Trusted Tech Store
          </h2>
          <p className="text-gray-600">
            Explore the latest gadgets, smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col justify-center" style={{backgroundColor:"rgb(255 230 229/var(--tw-bg-opacity,1))"}}>
          <h2 className="text-2xl font-bold mb-2">
            Bangladesh’s Trusted Tech Store
          </h2>
          <p className="text-gray-600">
            Explore the latest gadgets, smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col justify-center" style={{backgroundColor:"rgb(236 253 225/var(--tw-bg-opacity,1))"}}>
          <h2 className="text-2xl font-bold mb-2">
            Bangladesh’s Trusted Tech Store
          </h2>
          <p className="text-gray-600">
            Explore the latest gadgets, smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.smartphones, and accessories with
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
            reliable service and warranty support.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SixGridSection;
