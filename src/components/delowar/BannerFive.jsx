import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";

import BannerImage1 from "./../../../public/images/delowar/bannerfive1.png"
import BannerImage2 from "./../../../public/images/delowar/bannerfive2.png"
import BannerImage3 from "./../../../public/images/delowar/bannerfive3.png"
import BannerImage4 from "./../../../public/images/delowar/bannerfive4.png"
import BannerImage5 from "./../../../public/images/delowar/bannerfive5.png"
import BannerImage6 from "./../../../public/images/delowar/bannerfive6.png"
import axo from "../../assets/axios/Axios";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";

const retrieveAllBanners = async () => {
    const response = await axo.get(`${API_URL}banners`);
    console.log("topBannerData", response)
    return response.data;
}

const BannerFive = () => {

    const { data: AllBanners } = useQuery({
        queryKey: ["AllBanners"],
        queryFn: retrieveAllBanners,
    });

    // let AllBanners = un

    const bannerImages = (AllBanners || [])?.filter(ele => ele?.banner_position == 'banner_five')
    
    console.log("topBannerData", bannerImages)

    const BannerText = ({ele}) => {
        return (
            <div style={{position:'absolute', top:'50%', transform:'translate(0, -50%)', left:50, color:'#fff'}} >
                <h1 style={{fontSize:14, fontWeight:'600', color:'#999'}} >{ele?.title}</h1>
                <h1 style={{fontSize:40, fontWeight:'900', opacity:0.2, margin:'0px 0px 8px'}} >{ele?.des}</h1>
                <div
                    style={{
                        color:'#fff',
                        background:'#ff0000',
                        padding:'10px 20px',
                        borderRadius:30,
                        cursor:'pointer',
                        display:'inline-block'

                    }}
                >{ele?.button_title}</div>
            </div>
        )
    }

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >
                <div className="grid grid-cols-4 gap-4" style={{margin:'50px 0px'}} >
                    <div className="sm:col-span-4 md:col-span-2 lg:col-span-1" style={{position:'relative'}} >
                        <img 
                            style={{
                                display:'flex',
                                height: '100%',
                                width:'100%',
                                objectFit:'cover',
                                flex:1,
                                borderRadius:20
                            }}
                            src={IMAGE_URL+bannerImages[0]?.image}
                        />
                        <BannerText ele={bannerImages[0]} />
                    </div>
                    <div className="sm:col-span-4 md:col-span-2 lg:col-span-1" style={{position:'relative'}} >
                        <img 
                            style={{
                                display:'flex',
                                height: '100%',
                                width:'100%',
                                objectFit:'cover',
                                flex:1,
                                borderRadius:20
                            }}
                            src={IMAGE_URL+bannerImages[1]?.image}
                        />
                        <BannerText ele={bannerImages[1]} />
                    </div>
                    <div className="sm:col-span-4 lg:col-span-2" >
                        <div style={{position:'relative'}} >
                            <img 
                                style={{
                                    display:'flex',
                                    height: '100%',
                                    width:'100%',
                                    objectFit:'cover',
                                    flex:1,
                                    borderRadius:20
                                }}
                                src={IMAGE_URL+bannerImages[4]?.image}
                            />
                            <BannerText ele={bannerImages[4]} />
                        </div>
                    </div>
                    <div className="sm:col-span-4 lg:col-span-2" >
                        <div style={{position:'relative'}} >
                            <img 
                                style={{
                                    display:'flex',
                                    height: '100%',
                                    width:'100%',
                                    objectFit:'cover',
                                    flex:1,
                                    borderRadius:20
                                }}
                                src={IMAGE_URL+bannerImages[5]?.image}
                            />
                            <BannerText ele={bannerImages[5]} />
                        </div>
                    </div>
                    <div className="sm:col-span-4 md:col-span-2 lg:col-span-1" style={{position:'relative'}} >
                        <img 
                            style={{
                                display:'flex',
                                height: '100%',
                                width:'100%',
                                objectFit:'cover',
                                flex:1,
                                borderRadius:20
                            }}
                            src={IMAGE_URL+bannerImages[2]?.image}
                        />
                        <BannerText ele={bannerImages[2]} />
                    </div>
                    <div className="sm:col-span-4 md:col-span-2 lg:col-span-1" style={{position:'relative'}} >
                        <img 
                            style={{
                                display:'flex',
                                height: '100%',
                                width:'100%',
                                objectFit:'cover',
                                flex:1,
                                borderRadius:20
                            }}
                            src={IMAGE_URL+bannerImages[3]?.image}
                        />
                        <BannerText ele={bannerImages[3]} />
                    </div>
                    
                </div>
            </div>
        </section>
    )
} 

export default BannerFive