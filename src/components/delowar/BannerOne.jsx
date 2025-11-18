import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";

import BannerImage1 from "./../../../public/images/delowar/bannerone1.png"
import BannerImage2 from "./../../../public/images/delowar/bannerone2.png"

const BannerOne = () => {

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >
                <div className="grid grid-cols-2 gap-4" style={{margin:'20px 0px'}} >
                    <img 
                        style={{
                            display:'flex',
                            height: '100%',
                            // width:'100%',
                            objectFit:'cover',
                            flex:1
                        }}
                        src={BannerImage2}
                    />
                    <img 
                        style={{
                            display:'flex',
                            height: '100%',
                            // width:'100%',
                            objectFit:'cover',
                            flex:1
                        }}
                        src={BannerImage1}
                    />
                </div>
            </div>
        </section>
    )
} 

export default BannerOne