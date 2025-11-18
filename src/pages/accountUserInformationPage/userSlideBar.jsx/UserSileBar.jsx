import React from "react";
import UserProfile from "../userInfomation/UserProfile";
import MyOder from "../userInfomation/MyOder";
import AccountSetting from "../userInfomation/AccountSetting";
import Payment from "../userInfomation/Payment";
import MyEasySpace from "../userInfomation/MyEasySpace";
import LogOut from "../userInfomation/LogOut";
import axo from "../../../assets/axios/Axios";
import { API_URL } from "../../../assets/api/Api";
import { useQuery } from '@tanstack/react-query'
import { useAuthContext } from "../../../context/AuthContext";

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

export default function UserSideBar({ setIsBankPayment }) {
    const { user } = useAuthContext();

    const { data: userData } = useQuery({
        queryKey: ["userData"],
        queryFn: () => retrieveUser(user?.token),
    });
    return (
        <>
            <UserProfile userData={userData} />
            <div className='flex flex-col flex-wrap w-full bg-white mt-3.5'>
                <MyOder />
                <AccountSetting />
                <Payment onBankPayment={setIsBankPayment} />
                <MyEasySpace />
                <LogOut />
            </div>
        </>
    );
}