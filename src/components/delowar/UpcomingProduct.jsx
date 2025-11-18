import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";
import ProductList from "./ProductList";
import ProductListHeader from "./ProductListHeader";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";
import axo from "../../assets/axios/Axios";

const retrieveAllBanners = async () => {
    const response = await axo.get(`${API_URL}banners`);
    console.log("topBannerData", response)
    return response.data;
}

const retrieveDailyDealProducts = async () => {
    const response = await axo.get(`${API_URL}product/category/30/limit/4`);
    return response.data;
}

const UpcomingProduct = () => {

    const { data: DailyDealProducts } = useQuery({
        queryKey: ["DailyDealProducts"],
        queryFn: retrieveDailyDealProducts,
    });

    const { data: AllBanners } = useQuery({
        queryKey: ["AllBanners"],
        queryFn: retrieveAllBanners,
    });

    const firstProduct = Array.isArray(DailyDealProducts) && DailyDealProducts.length > 0 ? DailyDealProducts[0] : null;

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full" style={{marginTop:30}}  >
                
                <ProductListHeader 
                    title="Upcoming Products"
                />
                
                <hr style={{margin:'10px 0px'}} />
                <div className="grid grid-cols-4 gap-4" >
                    <img 
                        // src={FeatureBanner}
                        src={IMAGE_URL + AllBanners?.find(ele => ele?.banner_position == 'upcoming_banner')?.image}
                        className="sliderLeftBanner md:hidden sm:hidden lg:flex"

                    />
                    <div className="lg:col-span-3 md:col-span-4 sm:col-span-4">
                        <ProductList 
                            products={DailyDealProducts}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
} 

export default UpcomingProduct