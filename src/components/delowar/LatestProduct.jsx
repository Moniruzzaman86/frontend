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

const retrieveLatestProducts = async () => {
    const response = await axo.get(`${API_URL}product/category/31/limit/8`);
    return response.data;
}

const LatestProduct = () => {

    const { data: LatestProducts } = useQuery({
        queryKey: ["LatestProducts"],
        queryFn: retrieveLatestProducts,
    });

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >

                <div className="grid grid-cols-4 gap-4" >
                    <div className="sm:col-span-4 md:col-span-4 lg:col-span-1" style={{backgroundColor:'#f5f5f5', }} >
                        <div style={{}} >
                            <div
                                style={{
                                    padding:20
                                }}
                            >
                                <h1 style={{fontWeight:'bold', fontSize:20}} >Latest Products</h1>
                            </div>
                            {(LatestProducts?.slice(0, 6) || []).map(ele => 
                                <div className="shadow" style={{backgroundColor:'#fff', margin:"1px 10px", padding:20}} >
                                    <div className="grid grid-cols-2 gap-2">

                                        <div
                                            style={{
                                                display: 'flex',
                                                flex:1,
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                justifyContent:'center'
                                            }}
                                        >
                                            <img 
                                                style={{width:"70%", maxWidth:150}}
                                                src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStrGD27H243KcCJiho5eEsAcQ7LOCwnRaTSg&s"}
                                            />
                                        </div>
                                        
                                        <div className="col-span-1" >
                                            <h1 style={{fontWeight:'600', marginBottom:10}} >HOMOR X9b 5G</h1>
                                            <h1 style={{fontWeight:'600', marginBottom:10, color:'#ef722a'}} >TK. 36000</h1>
                                            <p>No Review Yet</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="sm:col-span-4 md:col-span-4 lg:col-span-3">

                        <ProductListHeader 
                            title="Latest Products"
                        />
                        
                        <hr style={{margin:'10px 0px'}} />

                        <ProductList 
                            products={LatestProducts}
                        />

                    </div>

                </div>
                
            </div>
        </section>
    )
} 

export default LatestProduct