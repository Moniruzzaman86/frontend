import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";
import { FaCog, FaCommentAlt, FaMobileAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";


const FeatureIntro = () => {


    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >
                <div className="grid grid-cols-4 gap-4">
                    <div 
                        className="shadow xl:col-span-1 md:col-span-2 sm:col-span-4 lg:col-span-2"
                        style={{
                            padding:"10px 20px",
                            borderRadius:5,
                            overflow:'hidden',
                            flexDirection:'row',
                            alignItems:'center',
                            display:'flex',
                            margin:'10px 0px 20px'
                        }}    
                    >
                        <div
                            style={{
                                backgroundColor:'#ef722a',
                                height:50, 
                                width:50,
                                borderRadius:50,
                                display:'flex',
                                justifyContent:'center',
                                alignItems:'center',
                                marginRight:20
                            }}
                        >
                            <FaMobileAlt 
                                color="#fff"
                                size={25}
                            />
                        </div>
                        <div>
                            <h1 style={{fontWeight:'500'}} >Outfit Finder</h1>
                            <h4 style={{fontSize:14}} >Find Outfit for Gadgets</h4>
                        </div>
                        
                    </div>
                    <div 
                        className="shadow xl:col-span-1 md:col-span-2 sm:col-span-4 lg:col-span-2"
                        style={{
                            padding:"10px 20px",
                            borderRadius:5,
                            overflow:'hidden',
                            flexDirection:'row',
                            alignItems:'center',
                            display:'flex',
                            margin:'10px 0px 20px'
                        }}    
                    >
                        <div
                            style={{
                                backgroundColor:'#ef722a',
                                height:50, 
                                width:50,
                                borderRadius:50,
                                display:'flex',
                                justifyContent:'center',
                                alignItems:'center',
                                marginRight:20
                            }}
                        >
                            <FaCommentAlt 
                                color="#fff"
                                size={25}
                            />
                        </div>
                        <div>
                            <h1 style={{fontWeight:'500'}} >Share Experience</h1>
                            <h4 style={{fontSize:14}} >Find Outfit for Gadgets</h4>
                        </div>
                        
                    </div>
                    <div 
                        className="shadow xl:col-span-1 md:col-span-2 sm:col-span-4 lg:col-span-2"
                        style={{
                            padding:"10px 20px",
                            borderRadius:5,
                            overflow:'hidden',
                            flexDirection:'row',
                            alignItems:'center',
                            display:'flex',
                            margin:'10px 0px 20px'
                        }}    
                    >
                        <div
                            style={{
                                backgroundColor:'#ef722a',
                                height:50, 
                                width:50,
                                borderRadius:50,
                                display:'flex',
                                justifyContent:'center',
                                alignItems:'center',
                                marginRight:20
                            }}
                        >
                            <FaWhatsapp 
                                color="#fff"
                                size={25}
                            />
                        </div>
                        <div>
                            <h1 style={{fontWeight:'500'}} >Online Support</h1>
                            <h4 style={{fontSize:14}} >Find Outfit for Gadgets</h4>
                        </div>
                        
                    </div>
                    <div 
                        className="shadow xl:col-span-1 md:col-span-2 sm:col-span-4 lg:col-span-2"
                        style={{
                            padding:"10px 20px",
                            borderRadius:5,
                            overflow:'hidden',
                            flexDirection:'row',
                            alignItems:'center',
                            display:'flex',
                            margin:'10px 0px 20px'
                        }}    
                    >
                        <div
                            style={{
                                backgroundColor:'#ef722a',
                                height:50, 
                                width:50,
                                borderRadius:50,
                                display:'flex',
                                justifyContent:'center',
                                alignItems:'center',
                                marginRight:20
                            }}
                        >
                            <FaCog 
                                color="#fff"
                                size={25}
                            />
                        </div>
                        <div>
                            <h1 style={{fontWeight:'500'}} >Apple Gadgets Carte</h1>
                            <h4 style={{fontSize:14}} >Find Outfit for Gadgets</h4>
                        </div>
                        
                    </div>
                </div>
            </div>
        </section>
    )
} 

export default FeatureIntro