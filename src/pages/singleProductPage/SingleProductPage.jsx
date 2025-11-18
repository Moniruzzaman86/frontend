import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import axo from "../../assets/axios/Axios";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";
import { useQuery } from "@tanstack/react-query";
import Breadcrum from "../../components/breadcrum/Breadcrum";
import DisplayImage from "./DisplayImage";
import ImageGallery from "./ImageGallery";
import ProductDetails from "./ProductDeatials";
import RelatedProduct from "./RelatedProduct";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import ProductDescription from "./ProductDescription";
import ProductAddToCart from "./ProductAddToCart";

const retrieveSingleProduct = async (productName) => {
    const response = await axo.get(`${API_URL}product/${productName}`);
    return response.data;
}

const retrieveBankEmibank = async () => {
    const response = await axo.get(`${API_URL}bankemis`);
    return response.data;
}

const retrieveBankRate = async (selectedEmi) => {
    const response = await axo.get(`${API_URL}bankemi/${selectedEmi}`);
    return response.data;
}

export default function SingleProductPage() {

    const { HiOutlineXMark, TbCurrencyTaka } = ReactIcons;

    const { productName } = useParams();

    const [currentImage, setCurrentImage] = useState("");
    const [currentPrice, setCurrentPrice] = useState("");
    const [oldPrice, setOldPrice] = useState("");
    const [currentStock, setCurrentStock] = useState(0);
    const [selectedbank, setSelectedbank] = useState(null);
    const [selectedEmi, setSelectedEmi] = useState(null);
    const [onEmi, setOnEmi] = useState(false);

    const { data: product } = useQuery({
        queryKey: ["product", productName],
        queryFn: () => retrieveSingleProduct(productName),
    });

    const { data: bankEMibank } = useQuery({
        queryKey: ["bankEMibank"],
        queryFn: retrieveBankEmibank,
    });

    const { data: bankRate } = useQuery({
        queryKey: ["bankRate", selectedEmi],
        queryFn: () => retrieveBankRate(selectedEmi),
    });

    useEffect(() => {
        if (bankEMibank && bankEMibank.length > 0) {
            const firstbank = bankEMibank[0];
            if (firstbank && firstbank) {
                setSelectedEmi(firstbank.id);
            }
        }
    }, [bankEMibank]);

    useEffect(() => {
        if (bankEMibank && bankEMibank.length > 0) {
            let selectedBankIndex = null;
            bankEMibank && bankEMibank.some((bank, index) => {
                let first = index.toString().includes('0');
                if (first) {
                    selectedBankIndex = index;
                    return true;
                }
                return false;
            });
            setSelectedbank(selectedBankIndex);
        }
    }, [bankEMibank]);

    const productDetails = product && product.map((productDetails) => productDetails);

    if (!currentImage && productDetails) {
        setCurrentImage(`${IMAGE_URL}${productDetails && productDetails[0].product_image}`);
    }

    const handleGalleryImageClick = (image) => {
        setCurrentImage(`${IMAGE_URL}${image}`);
    }

    const colorVariants = productDetails && productDetails[0].varients.filter(variant => variant.product_option === 'color');
    const countryVariants = productDetails && productDetails[0].varients.filter(variant => variant.product_option === 'country');
    const regionVariants = productDetails && productDetails[0].varients.filter(variant => variant.product_option === 'region');
    const storageVariants = productDetails && productDetails[0].varients.filter(variant => variant.product_option === 'storage');

    const handleColorVariantClick = (image, price, stock) => {
        setCurrentImage(`${IMAGE_URL}${image}`);
        setCurrentPrice(price);
        setCurrentStock(stock);
    }

    const handleCountryVariantClick = (price, stock) => {
        setCurrentPrice(price);
        setCurrentStock(stock);
    }

    const handleRegionVariantClick = (price, stock) => {
        setCurrentPrice(price);
        setCurrentStock(stock);
    }

    const handleStorageVariantClick = (price, stock) => {
        setCurrentPrice(price);
        setCurrentStock(stock);
    }

    const handleEmi = () => {
        setOnEmi(!onEmi);
    }

    const handleEmiClose = () => {
        setOnEmi(false);
    }

    if (!currentPrice && productDetails && productDetails[0]) {
        setCurrentPrice(productDetails && productDetails[0].final_price);
    }
    if (!oldPrice && productDetails && productDetails[0]) {
        setOldPrice(productDetails && productDetails[0].product_price);
    }
    if (!currentStock && productDetails && productDetails[0]) {
        setCurrentStock(productDetails && productDetails[0].stock);
    }

    const handleClickTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    const onBankClick = (id, index) => {
        setSelectedEmi(id);
        setSelectedbank(index);
    }

    return (
        <>
            <section className="relative top-0 left-0 right-0 py-5 w-full">

                {onEmi && <div className="bg-black/90 fixed top-0 left-0 right-0 w-full h-screen z-[9999]">
                    <div className="relative w-[40%] h-[50%] m-auto top-[20%] bg-white/90 rounded-lg">
                        <div className="flex flex-col flex-wrap px-2.5 py-2.5 w-full h-full">
                            <div className="flex flex-row flex-wrap justify-between items-center w-full pb-1.5 border-b border-black">
                                <h2 className="text-lg font-medium">EMI Options</h2>
                                <span className="" onClick={handleEmiClose}>
                                    <HiOutlineXMark className="text-3xl text-black cursor-pointer" />
                                </span>
                            </div>
                            <div className="grid grid-cols-[30%_70%] w-full h-[83%]">

                                <div className="flex flex-col flex-wrap w-full overflow-y-scroll">
                                    {bankEMibank && bankEMibank.map((bank, index) => (
                                        <div key={bank.id} className="flex flex-col flex-wrap gap-0.5 w-full bank-container">
                                            <button
                                                type="button"
                                                className={`${selectedbank === index ? "text-white bg-black" : "text-black bg-white"} text-base font-medium py-2.5 px-2.5 transition-all duration-300`}
                                                onClick={() => onBankClick(bank.id, index)}
                                            >
                                                {bank.bank_name}
                                            </button>
                                        </div>
                                    ))}

                                </div>

                                <div className="flex flex-col flex-wrap w-full overflow-y-scroll">
                                    <div className="flex flex-row justify-around items-center w-full mt-2.5">
                                        <span className="text-lg font-medium">Amount</span>
                                        <input className="text-base font-normal w-[70%] py-2.5 px-8 rounded-full" type="number" value={currentPrice} onChange={(e) => setCurrentPrice(e.target.value)} />
                                    </div>
                                    <div className="grid grid-cols-3 w-full mt-2.5 py-1.5 border-t border-b border-black">
                                        <span className="text-center">Plan (Monthly)</span>
                                        <span className="text-center">EMI</span>
                                        <span className="text-center">Effective Cost</span>
                                    </div>
                                    <div className="flex flex-col flex-wrap gap-y-2.5 w-full mt-2.5">
                                        {
                                            bankRate && bankRate.length > 0 ? (
                                                bankRate && bankRate.map((bank) => {
                                                    const emiCharge = (currentPrice * bank.rate) / 100;
                                                    const totalCost = parseFloat(currentPrice) + parseFloat(emiCharge);
                                                    return (
                                                        <div className="grid grid-cols-3 py-1.5 w-full border-b border-black" key={bank.id}>

                                                            <div className="flex flex-col flex-wrap justify-center items-center w-full border">{bank.month}</div>
                                                            <div className="flex flex-col flex-wrap justify-center items-center w-full">
                                                                <span className="flex flex-row flex-wrap items-center text-red-500"><TbCurrencyTaka className="text-xl" /> {emiCharge.toFixed(2)}</span>
                                                                (EMI Charge {bank.rate}%)
                                                            </div>
                                                            <div className="flex flex-col flex-wrap justify-center items-center w-full">
                                                                <span className="flex flex-row flex-wrap items-center text-red-500"><TbCurrencyTaka className="text-xl" /> {totalCost.toFixed(2)}</span>
                                                            </div>

                                                        </div>
                                                    )
                                                })
                                            ) : <div className="flex flex-col flex-wrap justify-center items-center w-full h-full">
                                                <span>No Data found This Bank</span>
                                            </div>
                                        }

                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-row flex-wrap justify-end items-center w-full pt-2 border-t border-black">
                                <Link className="text-base font-medium" to={"/"}>EMI FAQ</Link>
                            </div>
                        </div>
                    </div>
                </div>}

                <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                    <div className="flex flex-col flex-wrap w-full">
                        <Breadcrum product={productDetails && productDetails[0]} />

                        <div className="grid grid-cols-[35%_60%] gap-20 mt-8 w-full">
                            <div className="flex flex-col flex-wrap w-full">
                                <DisplayImage currentImage={currentImage} percentage={productDetails && productDetails[0].product_percentage} />
                                {<ImageGallery images={productDetails && productDetails[0].gallery} handleGalleryImageClick={handleGalleryImageClick} />}

                            </div>

                            <div className="flex flex-col flex-wrap w-full">
                                <ProductDetails productInfo={productDetails && productDetails[0]} currentPrice={currentPrice} oldPrice={oldPrice} currentStock={currentStock} colorVariants={colorVariants} handleColorVariantClick={handleColorVariantClick} countryVariants={countryVariants} handleCountryVariantClick={handleCountryVariantClick} regionVariants={regionVariants} handleRegionVariantClick={handleRegionVariantClick} storageVariants={storageVariants} handleStorageVariantClick={handleStorageVariantClick} handleEmi={handleEmi} />
                            </div>
                        </div>

                        <ProductAddToCart />

                        {<div className="flex flex-col flex-wrap mt-5 w-full">
                            <RelatedProduct product={productDetails && productDetails[3]} handleClickTop={handleClickTop} />
                        </div>}


                        <div className="flex flex-col flex-wrap w-full mt-16">
                            <ProductDescription productDetail={product && product[0]} />
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
