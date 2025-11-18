import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";
import axo from "../../assets/axios/Axios";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import Breadcrum from "../../components/breadcrum/Breadcrum";
import Carousel from "react-multi-carousel";
import WatchImage from "./../../../public/images/delowar/watch.png"
import DetailsButton from "../../components/delowar/DetailsButton";
import { BsBank } from "react-icons/bs";
import { BiCalculator, BiCartDownload, BiChevronRight, BiGift, BiMoney, BiStar,  } from "react-icons/bi";
import RelatedProduct from "../singleProductPage/RelatedProduct";
import ProductDescription from "../singleProductPage/ProductDescription";
import { useCart } from "../../context/CartContext";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { HiArrowRightOnRectangle } from "react-icons/hi2";
import { FiMinus, FiStar } from "react-icons/fi";
import { FaCross, FaPlus } from "react-icons/fa6";
import ProSpec from "../../components/delowar/ProSpec";
import { useAuthContext } from "../../context/AuthContext";
import axios from "axios";
import { FaHeart, FaStar, FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import moment from "moment";
import Modal from 'react-modal';

const retrieveSingleProduct = async (productName) => {
    const response = await axo.get(`${API_URL}product/${productName}`);
    return response.data;
}

// const retrieveRecentlyView = async (token) => {
//     const response = await axo.get(`${API_URL}recently-view`, {
//         headers: {
//             'Authorization': `Bearer ${token}`
//         }
//     });
//     console.log("response data", response.data);
//     return response.data;
// }

const createRecentView  = async (token, proId) => {
    const response = await axo.post(`${API_URL}recently-view`, {
        product_id:proId
    }, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    console.log("response", response.data);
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


const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 5
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 4
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 3
    }
  };

export default function SingleProductPageDelowar() {

    const { HiOutlineXMark, TbCurrencyTaka } = ReactIcons;

    const { productName } = useParams();

    const [currentImage, setCurrentImage] = useState("");
    const [currentPrice, setCurrentPrice] = useState("");
    const [oldPrice, setOldPrice] = useState("");
    const [currentStock, setCurrentStock] = useState(0);
    const [selectedbank, setSelectedbank] = useState(null);
    const [selectedEmi, setSelectedEmi] = useState(null);
    const [onEmi, setOnEmi] = useState(false);

    const [selectedPaymentOption, setSelectedPaymentOption] = useState(0);

    const { user } = useAuthContext();
    
    const [product, Setproduct] = useState([]);

    const [productInfo, SetproductInfo] = useState({})
    const [selectedAttributes, setSelectedAttributes] = useState({});
    const [filteredVariations, setFilteredVariations] = useState([]);
    const [selectedVariations, setselectedVariations] = useState(null);

    // const { data: product } = useQuery({
    //     queryKey: ["product", productName],
    //     queryFn: () => retrieveSingleProduct(productName),
    // });

    // const { data: recentlyView } = useQuery({
    //     queryKey: ["product", productName],
    //     queryFn: () => retrieveRecentlyView(user?.token),
    // });

    // console.log("recentlyView", recentlyView)

    const { data: bankEMibank } = useQuery({
        queryKey: ["bankEMibank"],
        queryFn: retrieveBankEmibank,
    });

    const { data: bankRate } = useQuery({
        queryKey: ["bankRate", selectedEmi],
        queryFn: () => retrieveBankRate(selectedEmi),
    });

    useEffect(() => {
        LoadProduct(productName)
    }, [productName])

    const LoadProduct = async (slug) => {
        const response = await axo.get(`${API_URL}product/${slug}`);
        if(response?.data){
            Setproduct(response?.data)
            if (response?.data) {
                if(response?.data && response?.data[0]){
                    SetproductInfo(response?.data[0])
                }
                setCurrentImage(`${IMAGE_URL}${response?.data && response?.data[0]?.product_image}`);
                setCurrentPrice(response?.data[0]?.final_price);
                // if(response?.data[0]?.variations?.length > 0){
                //     SetselectedVariant(response?.data[0]?.variations[0]?.id)
                // }
            }
        }
        
    }

    const handleAttributeChange = (attributeName, value) => {

        const updatedAttributes = {
            ...selectedAttributes,
            [attributeName]: value,
        };

        setSelectedAttributes(updatedAttributes);

        console.log("updatedAttributes", updatedAttributes)

        // Filter variations based on selected attributes
        const filtered = productInfo?.variations.filter(variation =>
            variation.attribute_values.every(attr =>
                updatedAttributes[attr.attribute.name] &&
                updatedAttributes[attr.attribute.name] === attr.value 
            )
        );

        setFilteredVariations(filtered);

        if(filtered.length > 0){
            setCurrentImage(IMAGE_URL + filtered[0]?.image)
            setCurrentPrice(filtered[0]?.price)
            setselectedVariations(filtered[0])
        }else{
            setCurrentImage(IMAGE_URL + productInfo?.product_image)
            setCurrentPrice(productInfo?.final_price)
            setselectedVariations(null)
        }

    };

    const getUniqueAttributes = (variations = []) => {
        const attributeMap = {};
    
        variations.forEach(variation => {
            variation.attribute_values.forEach(({ attribute, value }) => {
                if (!attributeMap[attribute.name]) {
                    attributeMap[attribute.name] = new Set();
                }
                attributeMap[attribute.name].add(value);
            });
        });
    
        // Convert Set to array
        return Object.entries(attributeMap).map(([name, values]) => ({
            name,
            values: Array.from(values),
        }));
    };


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

    const [addTOCart, setAddTOCart] = useState(false);

    const { addItem, addItemForce} = useCart();

    // const productVariations = productDetails && productDetails[1] && Object.groupBy(productDetails[1], ({ product_option }) => product_option);

    console.log("att", getUniqueAttributes(productInfo?.variations))

    const newAtts = getUniqueAttributes(productInfo?.variations)

    const reviews = productDetails && productDetails[4]

    console.log("productInfo", productInfo)

    const handleAddToCart = (productInfo) => {
        if(productInfo?.variations?.length > 0){
            if(!selectedVariations){
                toast.error("Please select a variant")
                return null
            }
            addItemForce({ ...productInfo, quantity: productCount || 1, product_variation:selectedVariations });

        }else{
            addItem({ ...productInfo, quantity: productCount });

        }
        setAddTOCart(!addTOCart);
    };

    const [productCount, setProductCount] = useState(1);

    const handleOptionChange = (optionValue) => {
        setSelectedPaymentOption(optionValue);
    };

    const decreaseCount = () => {
        if (productCount > 1) {
            setProductCount(productCount - 1);
        }
    };

    const increaseCount = () => {
        setProductCount(productCount + 1);
    };

    const [recentlyViews, setRecentlyViews] = useState([])

    useEffect(()=>{
        if(productInfo?.id, user?.token){
            createRecentView(user?.token, productInfo?.id)
        }

        if(user?.token){
            LoadRecentlyView()
        }

    }, [productInfo?.id, user?.token])

    const LoadRecentlyView = async () => {
        const res = await axios.get(API_URL+"recently-view", {
            headers: {
                'Authorization': `Bearer ${user?.token}`
            }
        })

        console.log("res", res)
        if(res?.data){
            setRecentlyViews(res?.data)
        }
    }

    const handleGalleryImageClick = (image) => {
        setCurrentImage(`${IMAGE_URL}${image}`);
    }

    const colorVariants = productDetails && productDetails[0]?.varients?.filter(variant => variant.product_option === 'color');
    const countryVariants = productDetails && productDetails[0]?.varients?.filter(variant => variant.product_option === 'country');
    const regionVariants = productDetails && productDetails[0]?.varients?.filter(variant => variant.product_option === 'region');
    const storageVariants = productDetails && productDetails[0]?.varients?.filter(variant => variant.product_option === 'storage');

    const [selectedVariantId, SetselectedVariantId] = useState("")

    const [selectedColor, SetselectedColor] = useState({})
    const [selectedStorage, SetselectedStorage] = useState({})
    const [selectedCountry, SetselectedCountry] = useState({})
    const [selectedRegion, SetselectedRegion] = useState({})

    const handleColorVariantClick = (image, price, stock, variantData) => {
        setCurrentImage(`${IMAGE_URL}${image}`);
        setCurrentPrice(price);
        setCurrentStock(stock);
        SetselectedColor(variantData)
    }

    const handleCountryVariantClick = (price, stock, variantData) => {
        setCurrentPrice(price);
        setCurrentStock(stock);
        SetselectedCountry(variantData)
    }

    const handleRegionVariantClick = (price, stock, variantData) => {
        setCurrentPrice(price);
        setCurrentStock(stock);
        SetselectedRegion(variantData)
    }

    const handleStorageVariantClick = (price, stock, variantData) => {

        console.log(variantData)
        setCurrentPrice(price);
        setCurrentStock(stock);
        SetselectedStorage(variantData)
    }

    const handleEmi = () => {
        setOnEmi(!onEmi);
    }

    const handleEmiClose = () => {
        setOnEmi(false);
    }

    if (!currentPrice && productDetails && productDetails[0]) {
        // setCurrentPrice(productDetails && productDetails[0].final_price);
    }
    if (!oldPrice && productDetails && productDetails[0]) {
        // setOldPrice(productDetails && productDetails[0].product_price);
    }
    if (!currentStock && productDetails && productDetails[0]) {
        // setCurrentStock(productDetails && productDetails[0].stock);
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

    const [activeTab, SetactiveTab] = useState("specification")

    const featureAva = [
        {icon:'star', name:'Star Review', value:productInfo?.reviews?.length,  icon:<BiStar size={30} />},
        {icon:'star', name:'Booking Money', value: 0,  icon:<BiMoney size={30} />},
        {icon:'star', name:'Purchase Point', value:productCount?.earn_points || 0,  icon:<BiGift size={30} />},
        {icon:'star', name:'Exchange Plan', value:productCount?.earn_points || 0,  icon:<BiGift size={30} />},
        {icon:'star', name:'Avaliable', value:'EMI', icon:<BiCalculator size={30} />},
    ]

    const navigate = useNavigate();


    const handleWishList = async () => {
        if (!user?.id) {
            toast.error("Please login first")
        } else {
            const url = `${API_URL}customer/wishlist/add?product_id=${productInfo.id}&user_id=${user.id}`;
            const token = user.token;
            try {
                const response = await fetch(url, {
                    method: "POST",
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (response.ok) {
                    toast.success("success");
                }
            } catch (error) {
                console.error("There was an error adding the product to the wishlist:", error);
            }
            navigate("/account/my-wishlist");
        }
    };

    const spec = [
        {
            "id": 1,
            "product_id": "201",
            "name": "Brand",
            "value": "Kospect"
        },
        {
            "id": 2,
            "product_id": "201",
            "name": "Storage",
            "value": "128MB"
        }
    ]

    const [showAddReview, setshowAddReview] = React.useState(false);

    function openModal() {
        setshowAddReview(true);
    }

    function afterOpenModal() {
        
    }

    function closeModal() {
        setshowAddReview(false);
    }

    const [submittingReview, setsubmittingReview] = React.useState(false);

    const handleAddReview = async (e) => {

        e.preventDefault()

        if(!reviewData?.rating){
            toast.error("Please select a rating")
            return null
        }

        if(!reviewData?.review){
            toast.error("Please write your comment")
            return null
        }

        setsubmittingReview(true)

        const token = user.token;

        try{

            const response = await axios.post(API_URL + 'customer/review/rating/add', {
                product_id:productInfo?.id,
                rating:reviewData?.rating,
                review:reviewData?.review
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            console.log("response",response )
            
            if(response?.data?.success){

                SetReviewData({
                    rating:0,
                    review:''
                })

                setshowAddReview(false)

                LoadProduct(productName)
    
                if(response?.data?.message){
                    toast.success(response?.data?.message)
                }
    
            }else{
                if(response?.data?.message){
                    toast.error(response?.data?.message)
                }
            }

        }catch(e){
            toast.error("something went wrong")
            console.error("Error adding review", e)
        }
        

        setsubmittingReview(false)

    }

    const [reviewData, SetReviewData] = useState({
        rating:0,
        review:''
    })

    

    console.log("filteredVariations", filteredVariations)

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

                                <div className="flex flex-col w-full overflow-x-scroll overflow-y-scroll">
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

                        <div className="grid lg:grid-cols-[35%_55%] md:grid-cols-1 gap-10 mt-8 w-full">
                            <div className="py-10" >
                                <img
                                    // src="https://images-cdn.ubuy.co.id/65b523e18b4abb041816eded-pre-owned-apple-iphone-x-64gb-factory.jpg"
                                    src={currentImage}
                                    className="mb-5"
                                    style={{width:'100%', border: '1px solid #dfdfdf', borderRadius:5, overflow: 'hidden'}}
                                />
                                <Carousel 
                                    responsive={responsive}
                                    infinite
                                    autoPlay
                                    draggable
                                >
                                    {(productInfo?.gallery || []).map(ele => 
                                        <img 
                                            onClick={() => setCurrentImage(IMAGE_URL + ele?.product_image)}
                                            style={{
                                                margin:"0px 0px 10px",
                                                border:currentImage ==IMAGE_URL + ele?.product_image ? "1px solid #ff0000" : "none"
                                            }}
                                            // src="https://images-cdn.ubuy.co.id/65b523e18b4abb041816eded-pre-owned-apple-iphone-x-64gb-factory.jpg"
                                            src={IMAGE_URL + ele?.product_image}
                                        />
                                    )}
                                </Carousel>
                            </div>
                            <div className="py-10" >
                                <div className="grid grid-cols-4 gap-6" >
                                    <div className="col-span-3 md:col-span-4 lg:col-span-3" >
                                        <div  style={{background:'#f5f5f5'}} >
                                            <div className="grid grid-cols-8" style={{padding:15, borderRadius:10}} >

                                                <div className="col-span-6" >
                                                    {productInfo?.brand?.brand_image && 
                                                        <img 
                                                            src={IMAGE_URL + productInfo?.brand?.brand_image}
                                                            style={{
                                                                height:"50px",
                                                                marginBottom:10
                                                            }}
                                                        />
                                                    }
                                                    {/* <h4 style={{fontSize:20}} >{productInfo?.brand?.brand_name}</h4> */}
                                                    <h4 style={{fontSize:20}} >{productInfo?.product_name}</h4>
                                                    {/* <h6 style={{fontSize:12}} >Natural Titanium | 128GB | International</h6> */}
                                                    <h6 style={{fontSize:12}} className="mt-3" >{productInfo?.short_des}</h6>

                                                </div>

                                                {productInfo?.product_price == productInfo?.final_price ?
                                                    <div className="col-span-2" style={{textAlign:'right'}} >
                                                        <h6 style={{fontSize:12}} >Price:</h6>
                                                        <h4 style={{fontSize:20, color:'#ea11fa'}} >${currentPrice || productInfo?.final_price}</h4>
                                                    </div>
                                                :
                                                    <div className="col-span-2" style={{textAlign:'right'}} >
                                                        <h6 style={{fontSize:12}} >Discount Price:</h6>
                                                        <h4 style={{fontSize:20, color:'#ea11fa'}} >${productInfo?.final_price}</h4>
                                                        <h6 style={{fontSize:12, textDecorationLine:'line-through'}} >{productInfo?.product_price}</h6>
                                                    </div>
                                                }

                                                

                                            </div>
                                            <div className="" style={{background:'#f5f5f5', padding:15, borderRadius:10,}} >

                                                <div style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap"}} >
                                                    <DetailsButton 
                                                        label={productInfo?.brand?.brand_name || productInfo?.category?.category_name}
                                                    />
                                                    <DetailsButton 
                                                        label="LOVE"
                                                        custom={
                                                            <FaHeart size={18} />
                                                        }
                                                        onClick={handleWishList}
                                                    />
                                                    <DetailsButton 
                                                        label="COMPARE"
                                                    />
                                                    <DetailsButton 
                                                        label="WHATSAPP"
                                                    />
                                                    <DetailsButton 
                                                        label={`SKU: ${productInfo?.sku}`}
                                                    />

                                                </div>

                                                <div className="mt-5" style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap"}} >
                                                    
                                                    {[`Regular Price: ${productInfo?.product_price}`, `Pro ID: ${productInfo?.id}`, `Status: ${productInfo?.stock > 0 ? "Avaliable" : "Not Avaliable"}`].map(ele => 
                                                        <div
                                                            style={{
                                                                color:'#000',
                                                                fontSize:12,
                                                                padding:"5px 10px",
                                                                borderRadius:5,
                                                                backgroundColor:'#fff',
                                                                fontWeight:'bold',
                                                                cursor:'pointer'
                                                            }}
                                                        >
                                                            {ele}
                                                        </div>    
                                                    )}

                                                </div>

                                            </div>
                                        </div>

                                        {newAtts?.length > 0 ?
                                            <div className="mt-10"  style={{background:'#f5f5f5', padding:15}} >
                                                {newAtts?.map(attribute => 
                                                    <div style={{flexDirection:'row', alignItems:'center', display:'flex'}} >
                                                        <div style={{width:80}} >{attribute?.name}:</div>
                                                        <div style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap",}} className="my-2" >
                                                            {attribute?.values?.map(value => 
                                                                attribute?.name == 'Color' ? 
                                                                <div
                                                                    style={{
                                                                        border:'2px solid #ddd',
                                                                        borderRadius:30,
                                                                        borderColor:selectedAttributes[attribute.name] == value ? "red" : "#ddd",
                                                                        cursor:'pointer'
                                                                    }}
                                                                    onClick={() => handleAttributeChange(attribute?.name, value)}
                                                                >
                                                                    <div 
                                                                        style={{
                                                                            margin:3,
                                                                            height:25,
                                                                            width:25,
                                                                            borderRadius:15,
                                                                            backgroundColor:value
                                                                        }}
                                                                    />
                                                                </div>
                                                                :
                                                                <DetailsButton 
                                                                    label={value}
                                                                    onClick={() => handleAttributeChange(attribute?.name, value)}
                                                                    active={selectedAttributes[attribute.name] == value}
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        : null }

                                        {/* {(
                                            colorVariants?.length > 0 ||
                                            countryVariants?.length > 0 ||
                                            storageVariants?.length > 0 ||
                                            regionVariants?.length > 0
                                        ) &&
                                            <div className="mt-10"  style={{background:'#f5f5f5', padding:15}} >

                                                {colorVariants?.length > 0 &&
                                                    <div style={{flexDirection:'row', alignItems:'center', display:'flex'}} >
                                                        <div style={{width:80}} >Color:</div>
                                                        <div style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap",}} className="my-2" >
                                                            {colorVariants && colorVariants?.map(ele => 
                                                                // <DetailsButton 
                                                                //     label={ele?.product_option_name}
                                                                //     onClick={() => handleColorVariantClick(ele.variants_image, ele.product_option_price, ele.product_option_stock, ele)}
                                                                //     active={selectedColor?.id == ele?.id}
                                                                // />
                                                                <div
                                                                    style={{
                                                                        border:'2px solid #ddd',
                                                                        borderRadius:30,
                                                                        borderColor:selectedColor?.id == ele?.id ? "red" : "#ddd",
                                                                        cursor:'pointer'
                                                                    }}
                                                                    onClick={() => handleColorVariantClick(ele.variants_image, ele.product_option_price, ele.product_option_stock, ele)}
                                                                >
                                                                    <div 
                                                                        style={{
                                                                            margin:3,
                                                                            height:25,
                                                                            width:25,
                                                                            borderRadius:15,
                                                                            backgroundColor:ele?.product_option_name
                                                                        }}
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                }

                                                {storageVariants?.length > 0 &&
                                                    <div style={{flexDirection:'row', alignItems:'center', display:'flex'}} >
                                                        <div style={{width:80}} >Storage:</div>
                                                        <div style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap",}} className="my-2" >
                                                            {storageVariants && storageVariants?.map(ele => 
                                                                <DetailsButton 
                                                                    label={ele?.product_option_name}
                                                                    onClick={() => handleStorageVariantClick(ele.variants_image, ele.product_option_price, ele)}
                                                                    active={selectedStorage?.id == ele?.id}
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                }

                                                {countryVariants?.length > 0 && 
                                                    <div style={{flexDirection:'row', alignItems:'center', display:'flex'}} >
                                                        <div style={{width:80}} >Country:</div>
                                                        <div style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap",}} className="my-2" >
                                                            {countryVariants?.length > 0 && countryVariants?.map(ele => 
                                                                <DetailsButton 
                                                                    label={ele?.product_option_name}
                                                                    onClick={() => handleCountryVariantClick(ele.variants_image, ele.product_option_price, ele)}
                                                                    active={selectedCountry?.id == ele?.id}
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                }
                                                
                                                {regionVariants?.length > 0 && 
                                                    <div style={{flexDirection:'row', alignItems:'center', display:'flex'}} >
                                                        <div style={{width:80}} >Region:</div>
                                                        <div style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap",}} className="my-2" >
                                                            {regionVariants?.length > 0 && regionVariants?.map(ele => 
                                                                <DetailsButton 
                                                                    label={ele?.product_option_name}
                                                                    onClick={() => handleRegionVariantClick(ele.variants_image, ele.product_option_price, ele)}
                                                                    active={selectedRegion?.id == ele?.id}
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                }

                                                
                                            </div>
                                        } */}
                                    </div>
                                    <div style={{background:'#000', display:'flex', alignItems:'center', justifyContent:'center'}}>
                                        <img 
                                            src={WatchImage}
                                            style={{
                                                width: "50%",
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="mt-10"  style={{background:'#f5f5f5', padding:15}} >

                                    <div style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap"}} >
                                        {featureAva?.map(ele => 
                                            <div onClick={handleEmi} className="flex flex-col flex-1 items-center justify-center" style={{height:120, background:'#fff', borderRadius:10, padding:5, cursor:'pointer', minWidth:100}} >
                                                {/* <BiStar size={30} /> */}
                                                {ele?.icon}
                                                <h2 style={{fontSize:16, fontWeight:600}} >{ele?.value}</h2>
                                                <h2 style={{fontSize:10, fontWeight:600}}>{ele?.name}</h2>
                                            </div>    
                                        )}
                                    </div>

                                    <div className="flex xl:flex-row lg:flex-col  flex-wrap gap-5 gap-x-5 mt-4">
                                        <div className={`xl:flex xl:flex-1 xl:flex-col lg:block sm:flex border-2 ${selectedPaymentOption === 0 ? 'border-blue-600' : 'border-gray-300'} h-[120px]`}>
                                            <label className="lg:flex flex-row flex-wrap w-full h-full gap-x-2.5">
                                                <span className="bg-gray-200/80 px-2.5 w-[13%] h-full flex justify-center items-center">
                                                    <input className="w-6 h-6" type="radio" name="paymentOption" value={currentPrice} onChange={() => handleOptionChange(0)} checked={selectedPaymentOption === 0} />
                                                </span>

                                                <div className="flex flex-col flex-wrap w-[83.5%] h-full justify-center gap-y-1.5">
                                                    <span className="flex flex-row flex-wrap items-center text-xl font-medium">{<TbCurrencyTaka className="text-2xl" />}{currentPrice}</span>
                                                    <span className="text-sm font-medium text-black/80">Cash Discount Price</span>
                                                    <span className="text-sm font-medium text-black/80">Online / Cash Payment</span>
                                                </div>
                                            </label>
                                        </div>
                                        <div className={`xl:flex xl:flex-1 xl:flex-col lg:block border-2 ${selectedPaymentOption === 1 ? 'border-blue-600' : 'border-gray-300'} h-[120px]`}>
                                            <label className="flex flex-row flex-wrap w-full h-full gap-x-2.5">
                                                <span className="bg-gray-200/80 px-2.5 w-[13%] h-full flex justify-center items-center">
                                                    <input className="w-6 h-6" type="radio" name="paymentOption" value={(currentPrice / 12).toFixed(2)} onChange={() => handleOptionChange(1)} checked={selectedPaymentOption === 1} />
                                                </span>
                                                <div className="flex flex-col flex-wrap w-[83.5%] h-full justify-center gap-y-1.5">
                                                    <span className="flex flex-row flex-wrap items-center text-xl font-medium">{<TbCurrencyTaka className="text-2xl" />}{(currentPrice / 12).toFixed(2)}</span>
                                                    <span className="flex flex-row flex-wrap items-center text-sm font-medium text-black/80">Regular Price: {<TbCurrencyTaka />} {currentPrice}</span>
                                                    <span className="text-sm font-medium text-black/80">0% EMI for up to 12 Months***</span>
                                                </div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                

                                <div className="flex flex-row flex-wrap gap-5 w-full mt-3">
                                    <div className="flex flex-row flex-wrap items-center gap-x-3.5">
                                        <div className="grid grid-cols-3 border border-red-500 rounded w-[150px]">
                                            <button className="text-lg font-medium border border-red-500 h-full py-2 flex justify-center items-center" type="button" onClick={decreaseCount}>
                                                <FiMinus className="text-base" />
                                            </button>
                                            <span className="text-lg font-medium border text-center border-red-500 h-full py-2">
                                                {productCount}
                                            </span>
                                            <button className="text-lg font-medium border border-red-500 h-full py-2 flex justify-center items-center" type="button" onClick={increaseCount}>
                                                <FaPlus className="text-base" />
                                            </button>
                                        </div>
                                    </div>                         
                                    <div className="flex flex-row flex-1 flex-wrap items-center gap-x-3.5">
                                        {addTOCart ? (
                                            <span className="w-[49%] lg:w-[50%] bg-[#FEC104] rounded text-white text-sm lg:text-base font-medium ">
                                                <Link
                                                    to={"/cart"}
                                                    className="flex flex-row flex-wrap justify-center items-center py-3.5 px-3 gap-x-1 text-xs lg:text-sm font-normal uppercase w-full text-center"
                                                >
                                                    <PiShoppingCartSimpleBold className="text-xl font-bold" />
                                                    <span>Go to cart</span>
                                                </Link>
                                            </span>
                                        ) : (
                                            <span className="w-[49%] lg:w-[50%] bg-[#FEC104] rounded text-white text-sm lg:text-base font-medium ">
                                                <button
                                                    onClick={() => handleAddToCart(productInfo)}
                                                    className="flex flex-row flex-wrap justify-center items-center py-3.5 px-3 gap-x-1 text-xs lg:text-sm font-normal uppercase w-full text-center"
                                                    type="button" >
                                                    <BiCartDownload className="text-xl font-bold" />
                                                    <span>Add to cart</span>
                                                </button>
                                            </span>
                                        )}

                                        <Link className={"flex flex-row flex-1 flex-wrap justify-center items-center gap-1 text-white bg-[#FE5721] text-xs lg:text-sm font-normal uppercase py-3.5 px-3 w-[45%] lg:w-[40%] rounded"} to={"/checkout"}>
                                            <HiArrowRightOnRectangle className="text-xl font-bold" />
                                            Buy now
                                        </Link>
                                    </div>
                                </div>
                                
                            </div>
                        </div>

                        <RelatedProduct product={productDetails && productDetails[3]} handleClickTop={handleClickTop} />

                        <div className="grid lg:grid-cols-3 md:grid-cols-1 gap-10 mt-10" >

                            <div className="col-span-2">

                                <div style={{display:'flex', flex:1, flexDirection:'row', gap:5, flexWrap:"wrap", borderBottom:'1px solid #ddd'}} className="mt-10" >
                                    {['Specification', 'Description', 'Warranty', 'Video', 'Rating'].map(ele =>
                                        <div 
                                            style={{
                                                padding:"10px 20px",
                                                borderTopLeftRadius:5,
                                                borderTopRightRadius:5,
                                                background: activeTab == ele ? 'red' : 'white',
                                                color: activeTab !== ele ? '#000' : 'white',
                                                marginRight:2,
                                                border:'1px solid #ddd',
                                                borderBottomWidth:0,
                                                cursor:'pointer'
                                            }}
                                            active={activeTab == ele}
                                            onClick={() => {
                                                SetactiveTab(ele)
                                                document.getElementById(ele).scrollIntoView({
                                                    behavior: 'smooth'
                                                })
                                            }}
                                        >
                                            {ele}
                                        </div>
                                    )}

                                </div>

                                <h1 style={{fontSize:25, fontWeight:'bold'}} id="Specification" className="mb-5 mt-10">Specification</h1>

                                {productInfo?.specs?.length == 0 ? <h1>No Specification Added</h1> : null }

                                <div class="relative overflow-x-auto"  >
                                    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 border-collapse border border-slate-500">
                                        <tbody>
                                            {productInfo?.specs?.map(ele =>
                                                <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                                    <th scope="row" style={{maxWidth:"50px"}} class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white border border-slate-700">
                                                        {ele?.name}
                                                    </th>
                                                    <td class="px-6 py-4 border border-slate-700">
                                                        {ele?.value}
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                <h1 id="Description" style={{fontSize:25, fontWeight:'bold'}} className="mb-5 mt-10">Description</h1>

                                <ProSpec 
                                    productInfo={productInfo}
                                />
                                
                                <h1 id="Warranty" style={{fontSize:25, fontWeight:'bold'}} className="mb-5 mt-10">Warranty</h1>

                                <h1>{productInfo?.warranty?.warranty_duration || "No Warranty"}</h1>

                                

                            </div>

                            <div>
                                <h1 className="my-5" style={{fontSize:24}}>Recently View</h1>
                                {recentlyViews?.map(ele => 
                                    <div className="shadow" style={{backgroundColor:'#fff', margin:"1px 10px", padding:20}} >
                                        <Link
                                            to={`/product/${ele?.product?.product_slug}`}
                                        >
                                        <div 
                                            className="grid grid-cols-2 gap-2"
                                        >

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
                                                    // src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStrGD27H243KcCJiho5eEsAcQ7LOCwnRaTSg&s"}
                                                    src={IMAGE_URL + ele?.product?.product_image}
                                                />
                                            </div>
                                            
                                            <div className="col-span-1" >
                                                <h1 style={{fontWeight:'600', marginBottom:10}} >{ele?.product?.product_name}</h1>
                                                <h1 style={{fontWeight:'600', marginBottom:10, color:'#ef722a'}} >TK. {ele?.product?.final_price}</h1>
                                                {/* <p>No Review Yet</p> */}
                                            </div>
                                        </div>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-6 gap-6 mt-10" >
                            <div className="col-span-4" >
                                <h1 id="Video" style={{fontSize:25, fontWeight:'bold'}} className="mb-5 ">Video</h1>

                                {productInfo?.product_video ?
                                    // <iframe width="420" height="315"
                                    //     src={"https://youtu.be/xY9Y4-yuFKY?si=e0S5iyPwpHwuK658"} >
                                    // </iframe>
                                    <iframe width="560" height="315" src={productInfo?.product_video} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                : 
                                    <h1>No Video Added</h1>
                                }

                                <h1 id="Rating" style={{fontSize:25, fontWeight:'bold'}} className="mb-5 mt-10">Rating</h1>

                                {reviews?.length == 0 ? 
                                    <h1>No Review Yet</h1> 
                                :
                                    <div className="flex flex-row items-center justify-between" >
                                        <div className="flex flex-row items-center" >
                                            {[1,2,3,4,5].map(ele => 

                                                <div style={{marginRight:10}} >
                                                    {parseFloat(productInfo?.reviews_avg_rating) >= ele ?
                                                        <FaStar size={30} color="ff0000" />
                                                    :
                                                        <BiStar opacity={0.2} size={30} color="ff0000" />
                                                    }
                                                </div>
                                                
                                                
                                            )}
                                        
                                            <h1 className="ml-4" >Based on {productInfo?.reviews_count} Reviews</h1>

                                        </div>

                                        <div 
                                            style={{
                                                height:40,
                                                width:150,
                                                borderRadius:20,
                                                border:'1px solid #000',
                                                alignItems: 'center',
                                                justifyContent:'center',
                                                cursor:'pointer',
                                                display:'flex'
                                            }}
                                            onClick={() => setshowAddReview(true)}
                                        >
                                            <h1>Write Review</h1>
                                        </div>
                                    </div>
                                }

                                {productInfo?.reviews?.map(ele => 

                                    <div
                                        style={{
                                            padding:20,
                                            background:'#f5f5f5',
                                            borderRadius:10,
                                            margin:10,
                                            marginTop:30,
                                        }}
                                    >   
                                        <div className="flex flex-row items-center mb-4" >
                                            <img 
                                                src={IMAGE_URL+ele?.user?.avatar}
                                                style={{
                                                    height:40,
                                                    width:40,
                                                    borderRadius:50,
                                                    objectFit:'cover',
                                                    marginRight:20
                                                }}
                                            />
                                            <div className="flex-1 flex flex-row items-center justify-between " >
                                                <div>
                                                    <h1 style={{fontSize:"20px"}} >{ele?.user?.name}</h1>
                                                    <h1 style={{fontSize:"14px"}} >{moment(ele?.created_at).fromNow()}</h1>
                                                </div>
                                                <div className="flex flex-row" >

                                                    {[1,2,3,4,5].map(innerEle => 

                                                        <div style={{marginRight:10}} >
                                                            {ele?.rating >= innerEle ?
                                                                <FaStar size={15} color="ff0000" />
                                                            :
                                                                <BiStar opacity={0.2} size={15} color="ff0000" />
                                                            }
                                                        </div>
                                                        
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <p>{ele?.review}</p>
                                    </div>
                                )}
                            </div>

                            <div className="col-span-2" style={{background:'#000', display:'flex', flex:1, alignContent:'center', justifyContent:'center'}} >
                                <img 
                                    src={WatchImage}
                                    style={{
                                        width: "50%",
                                        // flex:1,
                                        // height:'100%',
                                        objectFit:'contain'
                                    }}
                                />
                            </div>
                        </div>

                    </div>
                </div>
                <Modal
                    isOpen={showAddReview}
                    onAfterOpen={afterOpenModal}
                    onRequestClose={() => setshowAddReview(false)}
                    style={{
                        overlay: {
                            backgroundColor: 'rgba(0, 0, 0, 0.5)'
                        },
                        content: {
                            width:300,
                            top: '50%',
                            left: '50%',
                            right: 'auto',
                            bottom: 'auto',
                            marginRight: '-50%',
                            transform: 'translate(-50%, -50%)',
                        },
                    }}
                    contentLabel="Add Review"
                >
                    <div>
                        <div className="flex flex-row items-center justify-between mb-5" >
                            <h1 style={{fontSize:20, fontWeight:'bold'}} >Add Review</h1>
                            <button
                                onClick={() => setshowAddReview(false)}
                            >
                                <FaTimes />
                            </button>
                        </div>
                        <form onSubmit={handleAddReview}>
                            <div className="mb-4">
                                <h1 className="mb-3" >Select Rating</h1>
                                <div className="flex flex-row" >
                                    {[1,2,3,4,5].map(ele => 
                                        <div
                                            style={{
                                                cursor:'pointer',
                                            }}
                                            onClick={() => SetReviewData({...reviewData, ...{rating:ele}})}
                                        >
                                            {reviewData?.rating >= ele ?
                                                <FaStar size={30} color="ff0000" />
                                            :
                                                <BiStar size={30} color="ff0000" />
                                            }
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="mt-10">
                                <h1 className="mb-3" >Write Your Comment</h1>
                                <textarea
                                    value={reviewData?.review}
                                    onChange={(e) => SetReviewData({...reviewData, ...{review:e.target.value}})}
                                    style={{
                                        border: '1px solid #ddd',
                                        width:'100%',
                                        borderRadius:10,
                                        padding:"10px",
                                        minHeight:200
                                    }}
                                    required
                                >

                                </textarea>
                            </div>
                            <div className="flex flex-row justify-end mt-4">
                                <button type="submit" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Submit</button>

                            </div>
                        </form>
                    </div>
                </Modal>

            </section>
        </>
    );
}
