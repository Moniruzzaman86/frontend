import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";

import BannerImage1 from "./../../../public/images/delowar/bannertwo1.png"
import BannerImage2 from "./../../../public/images/delowar/bannertwo2.png"
import BannerImage3 from "./../../../public/images/delowar/bannertwo3.png"
import BannerImage4 from "./../../../public/images/delowar/bannertwo4.png"
import axo from "../../assets/axios/Axios";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";

const retrieveAllBanners = async () => {
    const response = await axo.get(`${API_URL}banners`);
    console.log("topBannerData", response)
    return response.data;
}

const BannerTwo = () => {

    const { data: AllBanners } = useQuery({
        queryKey: ["AllBanners"],
        queryFn: retrieveAllBanners,
    });

    const bannerImages = (AllBanners || [])?.filter(ele => ele?.banner_position == 'banner_two')

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >
                <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4" style={{margin:'20px 0px'}} >
                    {bannerImages?.map(ele => 
                        <div style={{position:'relative'}} >
                            <img 
                                style={{
                                    // display:'flex',
                                    height: '100%',
                                    width:'100%',
                                    objectFit:'cover',
                                    flex:1,
                                    borderRadius:20
                                }}
                                // src={BannerImage2}
                                src={IMAGE_URL+ele?.image}
                            />
                            <div style={{position:'absolute', top:'20%', left:20, color:'#fff'}} >
                                <h1 style={{fontSize:20, fontWeight:'200'}} >{ele?.title}</h1>
                                <h1 style={{fontSize:24, fontWeight:'600', margin:'3px 0px 8px'}} >{ele?.des}</h1>
                                <div
                                    style={{
                                        color:'#fff',
                                        border:'1px solid #fff',
                                        padding:'10px 20px',
                                        borderRadius:30,
                                        cursor:'pointer',
                                        display:'inline-block'

                                    }}
                                >{ele?.button_title}</div>
                            </div>
                        </div>
                    )}
                    
                    {/* <img 
                        style={{
                            display:'flex',
                            height: '100%',
                            // width:'100%',
                            objectFit:'cover',
                            flex:1,
                            borderRadius:20
                        }}
                        src={BannerImage1}
                    /> */}
                </div>
            </div>
        </section>
    )
} 

export default BannerTwo