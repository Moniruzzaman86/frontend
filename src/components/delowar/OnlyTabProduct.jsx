import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";
import ProductList from "./ProductList";
import ProductListHeader from "./ProductListHeader";
import { useEffect, useState } from "react";
import { API_URL } from "../../assets/api/Api";
import axo from "../../assets/axios/Axios";

const retrieveProducts = async (catId) => {
    const response = await axo.get(`${API_URL}product/category/${catId}/limit/8`);
    console.log(response)
    return response.data;
}

const OnlyTabProduct = () => {
    
    const [products, Setproducts] = useState([])

    const LoadData = async (catId) => {
        Setproducts(await retrieveProducts(catId))
    }

    useEffect(() => {
        LoadData()
    }, [])

    const [activeTab, SetactiveTab] =  useState(36)
    const tabData = [
        {
            name:'PC Component’s',
            id:36
        },
        {
            name:'Networking',
            id:37
        },
        {
            name:'Sequrity & Component’s',
            id:38
        },
        {
            name:'Office Equipment’s',
            id:39
        },
    ]

    const OnPressTab = (item) => {
        SetactiveTab(item?.id)
        LoadData(item?.id)
    }

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full" style={{marginTop:30}}  >
                
                <ProductListHeader 
                    // title="Feature Products"
                    tabData={tabData}
                    OnPressTab={OnPressTab}
                    activeTab={activeTab}
                />
                
                <hr style={{margin:'10px 0px'}} />
                <div className="grid grid-cols-4 gap-4" >
                    <img 
                        // style={{
                        //     display:'flex',
                        //     height: '100%',
                        //     // width:'100%',
                        //     objectFit:'cover',
                        //     flex:1
                        // }}
                        src={FeatureBanner}
                        className="sliderLeftBanner md:hidden sm:hidden lg:flex"

                    />
                    <div className="lg:col-span-3 md:col-span-4 sm:col-span-4">
                        <ProductList 
                            products={products}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
} 

export default OnlyTabProduct