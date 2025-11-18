import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";


import BannerImage1 from "./../../../public/images/delowar/bannersix1.png"
import BannerImage2 from "./../../../public/images/delowar/bannersix2.png"
import BannerImage3 from "./../../../public/images/delowar/bannersix3.png"
import BannerImage4 from "./../../../public/images/delowar/bannersix4.png"
import BannerImage5 from "./../../../public/images/delowar/bannersix5.png"

const BannerSix = () => {

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >
                <div className="grid grid-cols-9" style={{margin:'30px 0px'}} >
                    <div className="col-span-7" >
                        <div className="grid grid-cols-9">
                            <div className="col-span-4" >
                                <img 
                                    style={{
                                        display:'flex',
                                        height: '100%',
                                        width:'100%',
                                        objectFit:'cover',
                                        flex:1,
                                    }}
                                    src={BannerImage1}
                                    className="hover-zoom"
                                />
                            </div>
                            <div className="col-span-5" >
                                <img 
                                    style={{
                                        display:'flex',
                                        height: '100%',
                                        width:'100%',
                                        objectFit:'cover',
                                        flex:1,
                                    }}
                                    src={BannerImage2}
                                    className="hover-zoom"
                                />
                            </div>
                            <div className="col-span-5" >
                                <img 
                                    style={{
                                        display:'flex',
                                        height: '100%',
                                        width:'100%',
                                        objectFit:'cover',
                                        flex:1,
                                    }}
                                    src={BannerImage3}
                                    className="hover-zoom"
                                />
                            </div>
                            <div className="col-span-4" >
                                <img 
                                    style={{
                                        display:'flex',
                                        height: '100%',
                                        width:'100%',
                                        objectFit:'cover',
                                        flex:1,
                                    }}
                                    src={BannerImage4}
                                    className="hover-zoom"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="col-span-2" >
                        <img 
                            style={{
                                display:'flex',
                                height: '100%',
                                width:'100%',
                                objectFit:'cover',
                                flex:1,
                            }}
                            src={BannerImage5}
                            className="hover-zoom"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
} 

export default BannerSix