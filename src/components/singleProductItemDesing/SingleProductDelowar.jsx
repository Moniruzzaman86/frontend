import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../assets/api/Api";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import ProductPopUp from "../productPopUp/ProductPopUp";
import { useCart } from "../../context/CartContext";
import { FaCheck } from "react-icons/fa6";


export default function SingleProductDelowar({ product }) {

    const { addItem, cart  } = useCart()

    const [addTOCart, setAddTOCart] = useState(false);
    


    const { FaRegCircleQuestion } = ReactIcons;

    
    const [popUp, setPopUp] = useState(false);
    const { TbCurrencyTaka,  FaPlus } = ReactIcons;

    if (!product) {
        return null;
    }

    if (product.length > 0) {
        return <p>No Product Found</p>
    }

    const handlePopUp = () => {
        setPopUp(!popUp);
    }

    const handleAddToCart = () => {
        addItem({ ...product, quantity: 1 });
        setAddTOCart(!addTOCart);
    };

    useEffect(() => {

        if(cart?.find(ele => ele.id === product.id)){
            setAddTOCart(true)
        }

    }, [])

    return (
        <>
            <div className="flex flex-col flex-wrap justify-between items-center lg:gap-y-1.5 xl:gap-y-4 w-full rounded bg-[#F5F5F5] relative shadow" style={{overflow:'hidden'}} >
                <span className="text-white bg-red-500 w-16 text-center rounded text-sm font-normal py-1 px-1 rotate-90 absolute top-[4.5%] left-[-3%] z-[999]">sale!</span>
                <div className="flex flex-col flex-wrap justify-center items-center mt-1.5 w-[95%] h-[250px] rounded bg-white relative overflow-hidden" style={{margin:0, width:'100%'}} >
                    <div className="absolute top-[-20%] right-0 z-40 w-[60%] h-[90%] rounded-s-[100%] bg-[#EBEBEB]"></div>
                    <img className="w-[75%] h-[75%] cursor-pointer object-contain relative z-50" src={`${IMAGE_URL}${product.product_image}`} alt={product.product_name} loading="lazy" decoding="async" onClick={handlePopUp} />
                </div>
                <div className="flex flex-col flex-wrap gap-y-2.5 mx-auto lg:py-1.5 xl:py-2.5 w-[95%]">
                    {product.product_slug && <h2 className="text-sm lg:text-base font-bold tracking-normal leading-normal line-clamp-2">
                        <Link to={`/product/${product.product_slug}`}>{product.product_name}</Link>
                    </h2>}
                    <div className="flex flex-col flex-wrap w-full">
                        {product.brand.brand_name && <h5 className="block text-sm font-medium tracking-normal leading-normal">
                            <Link to={`/category?brandIds=${product.brand.id}`}>{product.brand.brand_name}</Link>
                        </h5>}
                    </div>
                    <div className="flex flex-row flex-wrap justify-between items-center w-full">
                        <div className="flex flex-row flex-wrap items-center gap-x-1.5">
                            {product.product_price && <del className="text-base font-bold flex flex-row flex-wrap items-center">
                                <TbCurrencyTaka
                                    className="text-base"
                                />
                                {product.product_price}
                            </del>}
                            {product.final_price && <span className="flex flex-row flex-wrap items-center text-lg font-bold">
                                <TbCurrencyTaka
                                    className="text-lg"
                                />
                                {product.final_price}
                            </span>}

                            
                        </div>
                        
                    </div>
                    {product.product_percentage && (
                        <div className="hidden lg:block text-base font-medium tracking-normal leading-normal py-0.5 px-1 rounded border-2 border-red-500" style={{width:100, alignItems:'center', justifyContent:'center', display:'flex'}} >
                            <span className="text-xs font-medium">
                                {product.product_percentage}
                                % off
                            </span>
                        </div>
                    )}
                </div>

                <div
                    style={{
                        position:'absolute',
                        bottom:-20,
                        right:-20,
                        height:60,
                        width:60,
                        borderRadius:40,
                        backgroundColor:'red',
                        cursor:'pointer'
                    }}
                    onClick={handleAddToCart}
                >
                    <div
                        style={{
                            position:'absolute',
                            top:12,
                            left:12,
                        }}
                    >
                        {addTOCart ?
                            <FaCheck
                                className="text-base"
                                style={{color:'#fff', fontSize:'20px'}}
                            />
                        :
                            <FaPlus
                                className="text-base"
                                style={{color:'#fff', fontSize:'20px'}}
                            />
                        }
                    </div>
                    
                </div>

            </div>
            {popUp && <ProductPopUp product={product} handlePopUp={handlePopUp} />}
        </>
    );
}
