import React, { useEffect, useState } from "react";
import UserSideBar from "../../accountUserInformationPage/userSlideBar.jsx/UserSileBar";
import axo from "../../../assets/axios/Axios";
import { API_URL, IMAGE_URL } from "../../../assets/api/Api";
import { useAuthContext } from "../../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ReactIcons } from "../../../assets/lib/ReactIcons";
import { RiDeleteBinLine } from "react-icons/ri";
import { useCart } from "../../../context/CartContext";
import Pagination from "../../../components/pagination/Pagination";

const retrieveWishListProduct = async (token, page, onSearch) => {
    const response = await axo.get(`${API_URL}customer/wishlist?page=${page}&search=${onSearch}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    return response.data;
}

export default function Wishlist() {
    const [onSearch, setOnSearch] = useState("");
    const { user } = useAuthContext();
    const { addItem } = useCart();
    const [addedToCart, setAddedToCart] = useState(new Set());
    const [removeId, setRemoveId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const { TbCurrencyTaka, PiShoppingCartSimpleBold, BiCartDownload } = ReactIcons;

    const navigate = useNavigate();
    const location = useLocation();

    const { data: wishListProduct, refetch, isSuccess } = useQuery({
        queryKey: ["wishListProduct", onSearch, currentPage],
        queryFn: () => retrieveWishListProduct(user.token, currentPage, onSearch),
    });

    const handleAddToCart = (product) => {
        addItem({ ...product, quantity: 1 });
        setAddedToCart(prev => new Set(prev).add(product.id));
    }

    useEffect(() => {
        if (isSuccess && wishListProduct) {
            setTotalPages(wishListProduct.last_page); 
        }
    }, [wishListProduct, isSuccess]);

    useEffect(() => {
        const params = new URLSearchParams();
        if (onSearch) params.set("search", onSearch);
        navigate(`${location.pathname}?${params.toString()}`);
        refetch();
    }, [onSearch, navigate, location.pathname, refetch]);

    const handleRemoveProduct = (id) => {
        setRemoveId(id);
    }

    useEffect(() => {
        const removeIdFun = async () => {
            if (removeId === null) return;
            try {
                const response = await fetch(API_URL+`customer/wishlist/remove/${removeId}`, {
                    method: "GET",
                    headers: {
                        'Authorization': `Bearer ${user.token}`
                    }
                });
                if (response.ok) {
                    refetch();
                    setRemoveId(null);
                } else {
                    throw new Error('Failed to remove item from wishlist');
                }
            } catch (error) {
                console.error('Error:', error);
            }
        };
        removeIdFun();
    }, [removeId, user.token, refetch]);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full pb-10 bg-[#F7F7F7] rounded">
                    <h2 className='text-xl font-bold uppercase text-red-500 py-5 px-5'>MY WISHLIST</h2>
                    <div className='grid grid-cols-[24.65%_74%] gap-5 w-full'>
                        <div className='flex flex-col flex-wrap w-full'>
                            <UserSideBar />
                        </div>
                        <div className='flex flex-col flex-wrap w-full bg-white'>
                            <div className='flex flex-row flex-wrap justify-between items-center py-2.5 px-2.5 w-full border-b-2 border-gray-300'>
                                <span className='text-2xl font-bold'>Your Wishlist</span>
                                <form>
                                    <input className="text-black/70 text-sm font-medium placeholder:text-sm placeholder:font-medium placeholder:text-black/70 border border-red-500 px-2.5 py-2.5 outline-none w-[280px]" type="search" value={onSearch} onChange={(e) => setOnSearch(e.target.value)} placeholder="Search" />
                                </form>
                            </div>
                            <div className="flex flex-col flex-wrap w-full px-5 pt-10">
                                <div className="flex flex-col flex-wrap w-full">
                                    {
                                        wishListProduct && wishListProduct.data.length > 0 ? (
                                            <div>
                                                {wishListProduct && wishListProduct.data.map((product) => (
                                                    <div className="flex flex-row flex-wrap justify-between items-center w-full py-2.5" key={product.product.id}>
                                                        <div className="flex flex-row flex-wrap gap-x-4">
                                                            <div className="flex flex-col flex-wrap">
                                                                <img className="w-[120px] h-[110px]" src={`${IMAGE_URL}${product.product.product_image}`} alt="" />
                                                            </div>
                                                            <div className="flex flex-col flex-wrap justify-center gap-y-2.5">
                                                                <Link className="text-lg font-semibold" to={product.product.product_slug}><h4>{product.product.product_name}</h4></Link>
                                                                <div className="flex flex-row flex-wrap items-center gap-x-0.5">
                                                                    <TbCurrencyTaka className="text-xl" />
                                                                    <span className="text-base font-semibold">{product.product.final_price}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-col flex-wrap">
                                                            <div className="flex flex-row flex-wrap gap-x-3.5">
                                                                <div className="flex flex-col flex-wrap">
                                                                    {addedToCart.has(product.product.id) ? (
                                                                        <span className="block w-[145px] bg-[#FEC104] text-white text-sm lg:text-base font-medium ">
                                                                            <Link
                                                                                to={"/cart"}
                                                                                className="flex flex-row flex-wrap justify-center items-center py-3 px-3 gap-x-1 text-sm font-normal uppercase w-full text-center"
                                                                            >
                                                                                <PiShoppingCartSimpleBold className="text-lg font-bold" />
                                                                                <span>Go to cart</span>
                                                                            </Link>
                                                                        </span>
                                                                    ) : (
                                                                        <span className="block w-[145px] bg-[#FEC104] text-white text-sm lg:text-base font-medium ">
                                                                            <button
                                                                                onClick={() => handleAddToCart(product.product)}
                                                                                className="flex flex-row flex-wrap justify-center items-center py-3 px-3 gap-x-1 text-sm font-normal uppercase w-full text-center"
                                                                                type="button" >
                                                                                <BiCartDownload className="text-lg font-bold" />
                                                                                <span>Add to cart</span>
                                                                            </button>
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <button className="w-[145px] flex flex-row flex-wrap justify-center items-center gap-x-1.5 border text-red-500 border-red-500 px-2.5 py-1 transition-all duration-500 hover:bg-red-500 hover:text-white" type="button" onClick={() => handleRemoveProduct(product.id)}>
                                                                    <RiDeleteBinLine />
                                                                    <span>Remove</span>
                                                                </button>
                                                            </div>
                                                        </div>

                                                    </div>
                                                ))}
                                                <div className="flex flex-col flex-wrap justify-end items-end w-full">
                                                    <Pagination
                                                        currentPage={currentPage}
                                                        totalPages={totalPages}
                                                        onPageChange={handlePageChange}
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col flex-wrap justify-center items-center w-full">
                                                <p className="text-2x font-medium">No product found</p>
                                            </div>
                                        )
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
