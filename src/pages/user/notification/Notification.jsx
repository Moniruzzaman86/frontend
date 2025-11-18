import React, { useState } from "react";
import UserSideBar from "../../accountUserInformationPage/userSlideBar.jsx/UserSileBar";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import { useAuthContext } from "../../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { ReactIcons } from "../../../assets/lib/ReactIcons";

const retrieveNotification = async (token, page) => {
    const response = await axo.get(`${API_URL}notifications?page=${page}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    return response.data;
}

export default function Notification() {
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const { user } = useAuthContext();

    const { TbCurrencyTaka } = ReactIcons;

    const { data: NotificationList } = useQuery({
        queryKey: ["NotificationList", currentPage],
        queryFn: () => retrieveNotification(user.token, currentPage),
    });

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    }

    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2x container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full pb-10 bg-[#F7F7F7] rounded">
                    <h2 className="text-xl font-bold uppercase text-red-500 py-5 px-5">NOTIFICATIONS</h2>
                    <div className='grid grid-cols-[24.65%_74%] gap-5 w-full'>
                        <div className='flex flex-col flex-wrap w-full'>
                            <UserSideBar />
                        </div>
                        <div className='flex flex-col flex-wrap w-full bg-white'>
                            <div className='flex flex-col flex-wrap py-2.5 px-2.5 w-full border-b-2 border-gray-300'>
                                <span className='text-2xl font-bold'>All Notifications</span>
                            </div>
                            <div className="flex flex-col flex-wrap w-full px-5 gap-y-4 pt-5">
                                {
                                    NotificationList && NotificationList.data.map((Notification) => (
                                        <div key={Notification.id}>
                                            <div className="flex flex-col flex-wrap">
                                                <h4 className="text-lg font-semibold">{Notification.data.type}</h4>
                                            </div>
                                            <div className="flex flex-col flex-wrap gap-y-2.5">
                                                {Notification.data.productDelivered && <span className="text-base font-normal">
                                                    {Notification.data.productDelivered && Notification.data.productDelivered.tracking}
                                                </span>}
                                                {Notification.data.productDelivered && <span className="flex flex-row flex-wrap items-center text-sm font-semibold">
                                                    <TbCurrencyTaka className="text-lg" />
                                                    {Notification.data.productDelivered.total_amount}
                                                </span>}
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}