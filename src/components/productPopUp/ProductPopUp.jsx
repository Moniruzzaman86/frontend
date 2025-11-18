import React, { useContext, useState, useEffect } from "react";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function ProductPopUp({ product, handlePopUp }) {
    const { addItem } = useCart();
    const [addTOCart, setAddTOCart] = useState(false);
    const [currentImage, setCurrentImage] = useState("");
    const [showWarranty, setShowWarranty] = useState(false);

    const { user: authUser } = useAuthContext();


    const navigate = useNavigate();

    const { PiShoppingCartSimpleBold, BiCartDownload, AiOutlineClose, AiOutlineExclamationCircle, HiArrowRightOnRectangle, TbCurrencyTaka, FaStar, FaRegHeart } = ReactIcons;

    const handlePopUpClose = () => {
        handlePopUp(false);
    }

    useEffect(() => {
        if (!currentImage && product.product_image) {
            setCurrentImage(`${IMAGE_URL}${product.product_image}`);
        }
    }, [currentImage, product.product_image]);

    const colorVariants = product.varients.filter(variant => variant.product_option === 'color');

    const handleColorVariantClick = (image) => {
        setCurrentImage(`${IMAGE_URL}${image}`);
    }

    const handleWarranty = (e) => {
        e.stopPropagation();
        setShowWarranty(!showWarranty);
    }

    const createMarkup = (htmlString) => {
        return { __html: htmlString };
    }

    const handleAddToCart = (product) => {
        addItem({ ...product, quantity: 1 });
        setAddTOCart(!addTOCart);
    };

    const showToastMessage = (type) => {
        if (type === "success") {
            toast.success("Wishlist Add Successfully");
        }
    }

    const handleWishList = async () => {
        if (authUser === null) {
            navigate("/user/login");
        } else {
            const url = `${API_URL}customer/wishlist/add?product_id=${product.id}&user_id=${authUser.id}`;
            const token = authUser.token;
            try {
                const response = await fetch(url, {
                    method: "POST",
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (response.ok) {
                    showToastMessage("success");
                }
            } catch (error) {
                console.error("There was an error adding the product to the wishlist:", error);
            }
            navigate("/account/my-wishlist");
        }
    };

    return (
        <div className="fixed top-0 left-0 right-0 w-full h-screen bg-black/90 z-[9999] flex justify-center items-center">
             <ToastContainer />
            <div className="flex flex-col flex-wrap justify-center items-center w-[95%] lg:w-1/2 h-[90%] lg:h-3/5 bg-white/90 rounded-xl relative">
                <span className="absolute top-2 right-2">
                    <AiOutlineClose className="text-2xl font-bold cursor-pointer" onClick={handlePopUpClose} />
                </span>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-2.5 w-full h-full overflow-auto">
                    {currentImage && <div className="flex flex-col flex-wrap justify-center items-center mt-10 lg:mt-0 w-full h-[200px] lg:h-full">
                        <div className="flex justify-center items-center w-[90%] h-full lg:h-4/5">
                            <img className="w-full h-full object-contain rounded" src={currentImage} alt="image" loading="lazy" decoding="async" />
                        </div>
                    </div>}

                    <div className="flex flex-col flex-wrap justify-center items-center w-full h-1/2 lg:h-full">
                        <div className="flex flex-col flex-wrap w-[90%] lg:w-4/5 h-4/5">
                            <div className="flex flex-col flex-wrap gap-y-1.5 lg:gap-y-4 w-full">
                                {product.product_name && <h2 className="text-xl font-bold tracking-normal leading-normal line-clamp-1">{product.product_name}</h2>}
                                {product.final_price && <span className="text-lg font-semibold flex flex-row flex-wrap items-center w-full"><TbCurrencyTaka className="text-3xl font-bold" />{product.final_price}</span>}
                                <div className="flex flex-row flex-wrap items-center gap-x-5">
                                    <div className="flex flex-row flex-wrap items-center gap-x-1.5 text-yellow-400 text-lg font-bold">
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                    </div>
                                    <button type="button" onClick={() => {
                                        handleWishList();
                                        showToastMessage();
                                    }}>
                                        <FaRegHeart className="text-2xl text-red-600" />
                                    </button>
                                </div>
                                {product.product_descriptions && <div className="flex flex-col flex-wrap w-[90%]">
                                    <p className="text-base text-justify line-clamp-6" dangerouslySetInnerHTML={createMarkup(product.product_descriptions)}></p>
                                </div>}

                                <div className="flex flex-row flex-wrap items-center gap-x-2.5 w-full relative">
                                    <span className="text-base font-bold tracking-normal leading-normal">1 Year Brand Warranty</span>
                                    <span onClick={handleWarranty}>
                                        <AiOutlineExclamationCircle className="text-lg font-bold cursor-pointer" />
                                    </span>
                                    {
                                        showWarranty && <div className="absolute top-[-500%] right-[-10%] bg-white shadow-lg w-[350px] px-2.5 py-2.5 rounded-lg z-[999]">
                                            <div className="flex flex-col flex-wrap gap-y-2.5 w-full">
                                                <h4>WARRANTY INFO</h4>
                                                <span>One Time Replacement In Warranty Period.</span>
                                                <h4><Link to={"/warranty"}>See Details</Link></h4>
                                            </div>
                                        </div>
                                    }
                                </div>
                                {colorVariants.length > 0 && <div className="flex flex-row flex-wrap gap-x-5">
                                    <span className="text-base font-semibold">Color:</span>
                                    {colorVariants.length > 0 &&
                                        <div className="flex flex-row flex-wrap gap-x-4">
                                            {colorVariants.map(variant => (
                                                <input
                                                    type="checkbox"
                                                    className="w-[28px] h-[28px] rounded cursor-pointer inline-block ring-2 hover:ring-4 transition-all duration-500"
                                                    style={{ backgroundColor: variant.product_option_name }}
                                                    key={variant.id}
                                                    onClick={() => handleColorVariantClick(variant.variants_image)}
                                                />
                                            ))}
                                        </div>
                                    }
                                </div>}
                                <div className="flex flex-row flex-wrap items-center gap-x-3.5">
                                    {addTOCart ? (
                                        <span className="w-[49%] lg:w-[40%] bg-[#FEC104] rounded text-white text-sm lg:text-base font-medium ">
                                            <Link
                                                to={"/cart"}
                                                className="flex flex-row flex-wrap justify-center items-center py-3 px-3 gap-x-1 text-xs lg:text-sm font-normal uppercase w-full text-center"
                                            >
                                                <PiShoppingCartSimpleBold className="text-xl font-bold" />
                                                <span>Go to cart</span>
                                            </Link>
                                        </span>
                                    ) : (
                                        <span className="w-[49%] lg:w-[40%] bg-[#FEC104] rounded text-white text-sm lg:text-base font-medium ">
                                            <button
                                                onClick={() => handleAddToCart(product)}
                                                className="flex flex-row flex-wrap justify-center items-center py-3 px-3 gap-x-1 text-xs lg:text-sm font-normal uppercase w-full text-center"
                                                type="button" >
                                                <BiCartDownload className="text-xl font-bold" />
                                                <span>Add to cart</span>
                                            </button>
                                        </span>
                                    )}

                                    <Link className={"flex flex-row flex-wrap justify-center items-center gap-1 text-white bg-[#FE5721] text-xs lg:text-sm font-normal uppercase py-3 px-3 w-[45%] lg:w-[40%] rounded"} to={"/checkout"}>
                                        <HiArrowRightOnRectangle className="text-xl font-bold" />
                                        Buy now
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
