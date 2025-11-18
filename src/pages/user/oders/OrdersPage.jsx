import React, { useEffect, useState } from "react";
import { useAuthContext } from "../../../context/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axo from "../../../assets/axios/Axios";
import { API_URL, IMAGE_URL } from "../../../assets/api/Api";
import UserProfile from "../../accountUserInformationPage/userInfomation/UserProfile";
import LogOut from './../../accountUserInformationPage/userInfomation/LogOut';
import UserSideBar from "../../accountUserInformationPage/userSlideBar.jsx/UserSileBar";
import moment from "moment";
import { FaLocationPin, FaMap, FaMapPin } from "react-icons/fa6";

const retrieveOrders = async (token, page, onSearch) => {
    const response = await axo.get(`${API_URL}orders?page=${page}&search=${onSearch}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    return response.data;
}

const retrieveUser = async (token) => {
    try {
        const response = await axo.get(`${API_URL}auth/user`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error retrieving user:', error);
        throw error;
    }
}

export default function OrdersPage() {
    const [onSearch, setOnSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const { user } = useAuthContext();

    const navigate = useNavigate();
    const location = useLocation();

    const { data: userData } = useQuery({
        queryKey: ["userData"],
        queryFn: () => retrieveUser(user?.token),
    });

    const { data: Orders, refetch, isSuccess } = useQuery({
        queryKey: ["Orders", onSearch, currentPage],
        queryFn: () => retrieveOrders(user.token, currentPage, onSearch),
    });

    console.log("Orders", Orders)

    useEffect(() => {
        if (isSuccess && Orders) {
            setTotalPages(Orders.last_page);
        }
    }, [Orders, isSuccess]);

    useEffect(() => {
        const params = new URLSearchParams();
        if (onSearch) params.set("search", onSearch);
        navigate(`${location.pathname}?${params.toString()}`);
        refetch();
    }, [onSearch, navigate, location.pathname, refetch]);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full pb-10 bg-[#F7F7F7] rounded">
                    <h2 className='text-xl font-bold uppercase text-red-500 py-5 px-5'>ORDERS</h2>
                    <div className='grid grid-cols-[24.65%_74%] gap-5 w-full'>
                        <div className='flex flex-col flex-wrap w-full bg-white'>
                            {/* <UserProfile userData={userData} />
                            <LogOut /> */}
                            <UserSideBar />

                        </div>
                        <div className='flex flex-col flex-wrap w-full bg-white'>
                            <div className='flex flex-row flex-wrap justify-between items-center py-2.5 px-2.5 w-full border-b-2 border-gray-300'>
                                <span className='text-2xl font-bold'>All Orders</span>
                                <form>
                                    <input className="text-black/70 text-sm font-medium placeholder:text-sm placeholder:font-medium placeholder:text-black/70 border border-red-500 px-2.5 py-2.5 outline-none w-[280px]" type="search" value={onSearch} onChange={(e) => setOnSearch(e.target.value)} placeholder="Search" />
                                </form>
                            </div>
                            <div className="flex flex-col flex-wrap w-full">
                                {Orders?.length > 0 ? (
                                    Orders?.map(ele => (
                                        
                                        <div 
                                            className="m-3  shadow"
                                            style={{
                                                borderRadius: 10,
                                                border:'1px solid #dfdfdf'
                                            }}
                                            key={ele.id}
                                        >
                                            <div className="p-5" >
                                                <div className="flex flex-row justify-between items-center" >
                                                    <div>
                                                        <h1 style={{fontSize:10}} >Order ID</h1>
                                                        <h1 style={{fontWeight:"bold", textTransform:"uppercase"}} >#{ele?.order_invoice}</h1>
                                                    </div>
                                                    <div className="flex flex-row items-center" >
                                                        <h1 
                                                            style={{fontSize:14, padding:"3px 10px", border:'1px solid #ddd', borderRadius:30}} 
                                                            className="mx-2"
                                                        >
                                                            Ordered On: {moment(ele?.created_at).format("DD MMM YYYY")}
                                                        </h1>
                                                        <h1 
                                                            style={{fontSize:14, padding:"3px 10px", border:'1px solid #ddd', borderRadius:30, color:'#ff0000', background:"rgba(255, 0, 0, 0.2)"}}  
                                                        >
                                                            {ele?.order_status}
                                                        </h1>
                                                    </div>
                                                </div>
                                                {/* <div className="flex flex-row justify-between items-center" >
                                                    <div 
                                                        style={{fontSize:12, color:'#555', padding:"3px 15px", border:'1px solid #ddd', borderRadius:30}} 
                                                        className="mx-2 flex flex-row items-center"
                                                    >
                                                        <FaLocationPin className="mr-2" />
                                                        {ele?.address}, {ele?.city}, {ele?.state}
                                                    </div>
                                                </div> */}
                                                <div className="flex flex-row flex-wrap my-3" >
                                                    {ele?.order_products?.map(pro => 
                                                        <div 
                                                            style={{
                                                                borderRadius:10,
                                                                overflow:'hidden',
                                                                border:'1px dashed #ddd',
                                                            }}  
                                                            className="flex flex-row items-center"
                                                        >
                                                            <div
                                                                style={{
                                                                    background:'#ddd'

                                                                }}
                                                            >
                                                                <img 
                                                                    src={IMAGE_URL + pro?.product?.product_image}
                                                                    style={{
                                                                        height:80,
                                                                        width:80,
                                                                        objectFit:'cover',
                                                                        flex:1,
                                                                    }}
                                                                />
                                                            </div>

                                                            <div style={{padding:10}} >
                                                                <h1 style={{fontSize:14, fontWeight:'bold'}} >{pro?.product?.product_name}</h1>
                                                                <h1 style={{fontSize:12, color:'#555'}} >Price: {pro?.product?.price} X {pro?.quantity}</h1>
                                                                {pro?.product_variation_id && pro?.product?.variations ? 
                                                                    <h1 
                                                                        style={{
                                                                            fontSize:10,
                                                                            fontWeight:'bold',
                                                                            color:'#000',
                                                                            textTransform:'uppercase'
                                                                        }} 
                                                                    >
                                                                        {pro?.product?.variations?.find(ele => ele.id == pro?.product_variation_id)?.attribute_values?.map(ele => `${ele?.value}, `)}
                                                                    </h1>
                                                                : null}
                                                            </div>

                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div 
                                                style={{fontSize:12, color:'#555',}} 
                                                className="mx-2 flex flex-row items-center mb-3 ml-5"
                                            >
                                                <FaLocationPin className="mr-2" />
                                                {ele?.address}, {ele?.city}, {ele?.state}
                                            </div>

                                            <div className="flex flex-row justify-between flex-wrap p-2"
                                                style={{
                                                    background:'#f5f5f5'
                                                }}
                                            >
                                                <div 
                                                    style={{fontSize:16, color:'#000', fontWeight:'bold'}} 
                                                    className="mx-2 flex flex-row items-center"
                                                >
                                                    Total: {ele?.grand_total}  
                                                </div>

                                                
                                                <Link
                                                    to={`/account/my-orders/${ele?.id}`}
                                                >
                                                    <div
                                                        style={{
                                                            padding:'10px 20px',
                                                            background:'#000',
                                                            color:'#fff',
                                                            fontSize:12,
                                                            fontWeight:'bold',
                                                            borderRadius:30,
                                                            cursor:'pointer',
                                                            display:'inline-block',
                                                            marginLeft:10,
                                                        }}
                                                    >
                                                        See Details
                                                    </div>
                                                </Link>

                                            </div>
                                            {/* <h2>{product.user_name}</h2>
                                            <span>{product.order_status}</span> */}
                                        </div>
                                    ))
                                ) : (
                                    <div className="flex flex-col flex-wrap w-full">
                                        <h2 className="text-center">No product</h2>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}