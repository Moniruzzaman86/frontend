import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";
import ProductList from "./ProductList";
import ProductListHeader from "./ProductListHeader";

import NewsLetterImage1 from './../../../public/images/delowar/newsletter1.png'
import NewsLetterImage2 from './../../../public/images/delowar/newsletter2.png'


const EmailNewsletter = () => {


    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"   >

                <div
                    className="news-letter"
                >
                    <img 
                        src={NewsLetterImage1}
                        style={{
                            position: "absolute",
                            bottom:0,
                            left:0,
                            opacity:0.5

                        }}
                    />

                    <img 
                        src={NewsLetterImage2}
                        style={{
                            position: "absolute",
                            top:0,
                            right:0,
                            opacity:0.5
                        }}
                    />

                    <div style={{zIndex:2}} >
                
                        <h1 style={{fontSize:40, color:"#fff", maxWidth:600, textAlign:'center'}} >Subscribe to our email newsletter and get 10% off</h1>

                        <div
                            style={{
                                minWidth:400,
                                maxWidth:"80%",
                                display: 'flex',
                                justifyContent:'space-between',
                                alignItems:'center',
                                margin:"40px auto 40px",
                                borderBottom:"1px solid #ddd",
                                paddingBottom:10,
                            }}
                        >
                            <div
                                style={{display:'flex', flex:1}}
                            >
                                <input 
                                    placeholder="Enter your email"
                                    style={{
                                        backgroundColor:'transparent',
                                        outline:"none",
                                        color:"#fff"
                                    }}
                                />
                            </div>
                            <div
                                style={{
                                    backgroundColor:'#fff',
                                    borderRadius:30,
                                    padding:"10px 20px",
                                    cursor:'pointer',
                                }}
                            >
                                Subscribe
                            </div>
                        </div>

                        <h1 style={{color:"#fff", maxWidth:600, textAlign:'center'}} >Join the 10000 users in our newsletter</h1>

                    </div>
                </div>
            </div>
        </section>
    )
} 

export default EmailNewsletter