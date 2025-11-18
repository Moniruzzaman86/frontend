import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";
import ProductList from "./ProductList";
import ProductListHeader from "./ProductListHeader";
import { API_URL } from "../../assets/api/Api";
import axo from "../../assets/axios/Axios";

const retrieveDailyDealProducts = async () => {
    const response = await axo.get(`${API_URL}product/category/30/limit/4`);
    return response.data;
}

const LatestNews = () => {

    const { data: DailyDealProducts } = useQuery({
        queryKey: ["DailyDealProducts"],
        queryFn: retrieveDailyDealProducts,
    });

    const firstProduct = Array.isArray(DailyDealProducts) && DailyDealProducts.length > 0 ? DailyDealProducts[0] : null;

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"   >

                <div
                    style={{
                        margin:'30px 0px'
                    }}
                >
                
                    <ProductListHeader 
                        title="Our Latest News"
                    />
                    
                    <hr style={{margin:'10px 0px 20px'}} />
                    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" >
                        {[1,1,1].map(ele => 
                            <div
                                className="news-item"
                            >
                                {/* <img 
                                    style={{
                                        position:"absolute",
                                        // top:0,
                                        // bottom:0,
                                        // left:0,
                                        // right:0,
                                        height:'100%',
                                        width:'100%',
                                        objectFit:'cover',
                                    }}
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW94TDo21Vo9ekJaGHZzVE68X_RO6_TPK23w&s"
                                /> */}
                                
                                    <div
                                        style={{
                                            background:'#fff',
                                            padding:"20px 30px",
                                            margin:"200px 10px 10px",
                                            borderRadius:15,
                                            overflow:'hidden'
                                        }}
                                    >
                                        <div
                                            style={{
                                                display:'flex',
                                                justifyContent:'space-between',
                                                alignItems:'center',
                                                marginBottom:15
                                            }}
                                        >
                                            <h1 style={{fontSize:12, color:"#555"}} >July 4, 2024</h1>
                                            <h1 style={{fontSize:12, color:"#555", fontWeight:'bold'}} >By Imran Hossain</h1>

                                        </div>
                                        <h1 style={{fontWeight:'600', marginBottom:10}} >Latest News Title Latest News Title Latest News Title </h1>
                                    </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </section>
    )
} 

export default LatestNews