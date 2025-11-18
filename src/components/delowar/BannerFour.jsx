import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";

import BannerImage1 from "./../../../public/images/delowar/bannerfour1.png"
import BannerImage2 from "./../../../public/images/delowar/bannerfour2.png"
import BannerImage3 from "./../../../public/images/delowar/bannerfour3.png"
import BannerImage4 from "./../../../public/images/delowar/bannerfour4.png"
import { IMAGE_URL } from "../../assets/api/Api";

const retrieveAllBanners = async () => {
    const response = await axo.get(`${API_URL}banners`);
    console.log("topBannerData", response)
    return response.data;
}

const BannerFour = () => {

    const { data: AllBanners } = useQuery({
        queryKey: ["AllBanners"],
        queryFn: retrieveAllBanners,
    });

    const bannerImages = (AllBanners || [])?.filter(ele => ele?.banner_position == 'banner_four')

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >
                <div className="grid grid-cols-4 gap-4" style={{margin:'50px 0px'}} >
                    <div
                        style={{position:'relative'}}
                        className="sm:col-span-2 md:col-span-2 lg:col-span-1"
                    >
                        <img 
                            style={{
                                display:'flex',
                                height: '100%',
                                // width:'100%',
                                objectFit:'cover',
                                flex:1,
                                borderRadius:20
                            }}
                            // src={BannerImage4}
                            src={IMAGE_URL + bannerImages[1]?.image}
                        />
                        <div style={{position:'absolute', top:'15%', left:50, color:'#fff'}} >
                            <h1 style={{fontSize:30, fontWeight:'200'}} >{bannerImages[1]?.title}</h1>
                            <h1 style={{fontSize:36, fontWeight:'600', margin:'3px 0px 8px', maxWidth:250}} >{bannerImages[1]?.des}</h1>
                            <div
                                style={{
                                    color:'#fff',
                                    border:'1px solid #fff',
                                    padding:'10px 20px',
                                    borderRadius:30,
                                    cursor:'pointer',
                                    display:'inline-block'

                                }}
                            >{bannerImages[1]?.button_title}</div>
                        </div>
                    </div>
                    <div className="col-span-2 md:hidden sm:hidden lg:block" >
                        <div
                            style={{position:'relative'}}
                        >
                            <img 
                                style={{
                                    display:'flex',
                                    // height: '100%',
                                    width:'100%',
                                    objectFit:'cover',
                                    flex:1,
                                    borderRadius:20
                                }}
                                // src={BannerImage2}
                                src={IMAGE_URL + bannerImages[0]?.image}
                            />
                            <div style={{position:'absolute', top:'15%', left:50, color:'#fff'}} >
                                <h1 style={{fontSize:30, fontWeight:'200'}} >{bannerImages[0]?.title}</h1>
                                <h1 style={{fontSize:36, fontWeight:'600', margin:'3px 0px 8px', maxWidth:250}} >{bannerImages[0]?.des}</h1>
                                <div
                                    style={{
                                        color:'#fff',
                                        border:'1px solid #fff',
                                        padding:'10px 20px',
                                        borderRadius:30,
                                        cursor:'pointer',
                                        display:'inline-block'

                                    }}
                                >{bannerImages[0]?.button_title}</div>
                            </div>
                        </div>
                        <div style={{height:18}} />
                        <div 
                            style={{position:'relative'}} 
                        >
                            <img 
                                style={{
                                    display:'flex',
                                    // height: '100%',
                                    width:'100%',
                                    objectFit:'cover',
                                    flex:1,
                                    borderRadius:20
                                }}
                                // src={BannerImage3}
                                src={IMAGE_URL + bannerImages[3]?.image}
                            />
                            <div style={{position:'absolute', top:'15%', left:50, color:'#fff'}} >
                                <h1 style={{fontSize:30, fontWeight:'200'}} >{bannerImages[3]?.title}</h1>
                                <h1 style={{fontSize:36, fontWeight:'600', margin:'3px 0px 8px', maxWidth:250}} >{bannerImages[3]?.des}</h1>
                                <div
                                    style={{
                                        color:'#fff',
                                        border:'1px solid #fff',
                                        padding:'10px 20px',
                                        borderRadius:30,
                                        cursor:'pointer',
                                        display:'inline-block'

                                    }}
                                >{bannerImages[3]?.button_title}</div>
                            </div>
                        </div>
                    </div>
                    <div 
                        style={{position:'relative'}}
                        className="sm:col-span-2 md:col-span-2 lg:col-span-1" 
                    >
                        <img 
                            style={{
                                display:'flex',
                                height: '100%',
                                // width:'100%',
                                objectFit:'cover',
                                flex:1,
                                borderRadius:20
                            }}
                            // src={BannerImage1}
                            src={IMAGE_URL + bannerImages[2]?.image}
                        />
                        <div style={{position:'absolute', top:'15%', left:50, color:'#fff'}} >
                            <h1 style={{fontSize:30, fontWeight:'200'}} >{bannerImages[2]?.title}</h1>
                            <h1 style={{fontSize:36, fontWeight:'600', margin:'3px 0px 8px', maxWidth:250}} >{bannerImages[2]?.des}</h1>
                            <div
                                style={{
                                    color:'#fff',
                                    border:'1px solid #fff',
                                    padding:'10px 20px',
                                    borderRadius:30,
                                    cursor:'pointer',
                                    display:'inline-block'

                                }}
                            >{bannerImages[2]?.button_title}</div>
                        </div>
                    </div>
                    <div className="sm:col-span-4 md:col-span-4 lg:col-span-2 lg:hidden" >
                        <div
                            style={{position:'relative'}}
                        >
                            <img 
                                style={{
                                    display:'flex',
                                    // height: '100%',
                                    width:'100%',
                                    objectFit:'cover',
                                    flex:1,
                                    borderRadius:20
                                }}
                                // src={BannerImage2}
                                src={IMAGE_URL + bannerImages[0]?.image}
                            />
                            <div style={{position:'absolute', top:'15%', left:50, color:'#fff'}} >
                                <h1 style={{fontSize:30, fontWeight:'200'}} >{bannerImages[0]?.title}</h1>
                                <h1 style={{fontSize:36, fontWeight:'600', margin:'3px 0px 8px', maxWidth:250}} >{bannerImages[0]?.des}</h1>
                                <div
                                    style={{
                                        color:'#fff',
                                        border:'1px solid #fff',
                                        padding:'10px 20px',
                                        borderRadius:30,
                                        cursor:'pointer',
                                        display:'inline-block'

                                    }}
                                >{bannerImages[0]?.button_title}</div>
                            </div>
                        </div>
                        <div style={{height:18}} />
                        <div 
                            style={{position:'relative'}} 
                        >
                            <img 
                                style={{
                                    display:'flex',
                                    // height: '100%',
                                    width:'100%',
                                    objectFit:'cover',
                                    flex:1,
                                    borderRadius:20
                                }}
                                // src={BannerImage3}
                                src={IMAGE_URL + bannerImages[3]?.image}
                            />
                            <div style={{position:'absolute', top:'15%', left:50, color:'#fff'}} >
                                <h1 style={{fontSize:30, fontWeight:'200'}} >{bannerImages[3]?.title}</h1>
                                <h1 style={{fontSize:36, fontWeight:'600', margin:'3px 0px 8px', maxWidth:250}} >{bannerImages[3]?.des}</h1>
                                <div
                                    style={{
                                        color:'#fff',
                                        border:'1px solid #fff',
                                        padding:'10px 20px',
                                        borderRadius:30,
                                        cursor:'pointer',
                                        display:'inline-block'

                                    }}
                                >{bannerImages[3]?.button_title}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
} 

export default BannerFour