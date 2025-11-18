import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";
import ProductList from "./ProductList";
import ProductListHeader from "./ProductListHeader";

import NewsLetterImage1 from './../../../public/images/delowar/whyus1.png'
import NewsLetterImage2 from './../../../public/images/delowar/whyus2.png'
import NewsLetterImage3 from './../../../public/images/delowar/whyus3.png'


const WhyUs = () => {


    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"   >

                <div className="grid grid-cols-4 gap-4" style={{margin:'30px 0px', padding:"30px 0px", backgroundColor:'#f5f5f5'}} >

                    <div className="sm:col-span-4 md:col-span-2 lg:col-span-1" style={{padding:"30px 40px"}} >
                        <h1 style={{fontSize:30, color:"#000", maxWidth:600, marginBottom:'20px' }} >Why Shop With Dexons</h1>
                        <p style={{fontSize:14}} >A range of stylsh braclets to match yopur mood your outfit</p>
                        <div
                            style={{
                                backgroundColor:'#225cd2',
                                borderRadius:30,
                                padding:"10px 30px",
                                cursor:'pointer',
                                color:'#fff',
                                display:'inline-block',
                                marginTop:30
                            }}
                        >
                            {"Learn More  >"}
                        </div>
                    </div>

                    <div
                        style={{
                            backgroundColor:'#fff',
                            padding:20,
                        }}
                        className="sm:col-span-4 md:col-span-2 lg:col-span-1"
                    >

                        <img 
                            src={NewsLetterImage1}
                            style={{
                                height:100,
                                width:100,
                            }}
                        />

                        <h1 style={{fontSize:16, color:"#000", maxWidth:600, margin:'20px 0px' }} >Why Shop With Dexons</h1>
                        <p style={{fontSize:14, color:"grey"}} >A range of stylsh braclets to match yopur mood your outfit</p>
                        <p style={{fontWeight:'bold', color:'#225cd2', marginTop:60}} >Get the offer {">"}</p>


                    </div>

                    <div
                        style={{
                            backgroundColor:'#fff',
                            padding:20,
                        }}
                        className="sm:col-span-4 md:col-span-2 lg:col-span-1"
                    >

                        <img 
                            src={NewsLetterImage2}
                            style={{
                                height:100,
                                width:100,
                            }}
                        />

                        <h1 style={{fontSize:16, color:"#000", maxWidth:600, margin:'20px 0px' }} >Why Shop With Dexons</h1>
                        <p style={{fontSize:14, color:"grey"}} >A range of stylsh braclets to match yopur mood your outfit</p>
                        <p style={{fontWeight:'bold', color:'#225cd2', marginTop:60}} >Get the offer {">"}</p>

                    </div>

                    <div
                        style={{
                            backgroundColor:'#fff',
                            padding:20,
                        }}
                        className="sm:col-span-4 md:col-span-2 lg:col-span-1"
                    >

                        <img 
                            src={NewsLetterImage3}
                            style={{
                                height:100,
                                width:100,
                            }}
                        />

                        <h1 style={{fontSize:16, color:"#000", maxWidth:600, margin:'20px 0px' }} >Why Shop With Dexons</h1>
                        <p style={{fontSize:14, color:"grey"}} >A range of stylsh braclets to match yopur mood your outfit</p>
                        <p style={{fontWeight:'bold', color:'#225cd2', marginTop:60}} >Get the offer {">"}</p>

                    </div>

                </div>

                
            </div>
        </section>
    )
} 

export default WhyUs