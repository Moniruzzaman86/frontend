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
import { AllBrand } from "../../context/BrandsContext";
import { useContext } from "react";


const LeadingBrand = () => {

   
    const brands = useContext(AllBrand);

    console.log("brands", brands)


    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >
                
                <div
                    className="leading-brand"
                >
                    <h1 style={{fontSize:22, color:"#ef722a", fontWeight:'bold', textAlign:'center', marginBottom:30}} >Leading hightlighter Brands: Unleash Innovation with our Diverse brand Selection</h1>
                    <div className="grid grid-cols-5 gap-4" >
                        {brands?.map((ele, index) => 
                            <div
                                key={index}
                                style={{
                                    backgroundColor:'#fff',
                                    borderRadius: '10px',
                                    // height:80,
                                    display:'flex',
                                    flexDirection:'column',
                                    alignItems:'center',
                                    justifyContent:'center',
                                    padding:"10px 0px"
                                }}
                            >
                            
                                <img 
                                    // src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdgt5kRgbDXW-VaCvSyHDp1uo_aUOK9sj84Q&s'
                                    src={IMAGE_URL+ele?.brand_image}
                                    style={{width:'50%'}}
                                />

                                <h3 style={{fontWeight:'bold', marginTp:10}}>{ele.brand_name}</h3>

                            </div>
                        )}
                        {/* <img 
                            style={{
                                display:'flex',
                                height: '100%',
                                // width:'100%',
                                objectFit:'cover',
                                flex:1
                            }}
                            src={FeatureBanner}
                        /> */}
                    </div>

                    <div
                        style={{
                            padding:"10px 20px",
                            backgroundColor:'#ef722a',
                            borderRadius: '10px',
                            width:250,
                            margin:'20px auto 20px',
                            textAlign: 'center',
                            color: '#fff',
                            fontWeight:'bold'
                        }}
                    >
                        Discover Our All Brands
                    </div>

                </div>
            </div>
        </section>
    )
} 

export default LeadingBrand