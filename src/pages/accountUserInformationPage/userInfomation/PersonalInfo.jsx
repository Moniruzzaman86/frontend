import React, { useEffect, useState } from "react";
import axo from "../../../assets/axios/Axios";
import { API_URL, IMAGE_URL } from "../../../assets/api/Api";
import { useAuthContext } from "../../../context/AuthContext";
import moment from "moment";
import { toast } from "react-toastify";
import axios from "axios";

export default function PersonalInfo({ onEdit, handleEditCancel }) {


    const { user } = useAuthContext();

    const [userData, SetuserData] = useState({})
    const [saving, Setsaving] = useState(false)

    useEffect(() => {

        LoadProfile()

    }, [])

    const LoadProfile = async () => {

        const res = await axo.get(API_URL + "auth/profile/details", {
            headers: {
                'Authorization': `Bearer ${user?.token}`
            }
        })

        if (res?.data?.user) {
            SetuserData(res?.data?.user)
        }

        console.log("LoadProfile", res)

    }

    const SaveInfo = async () => {

        console.log("SaveInfo", userData)

        if (!userData?.name) {
            toast.error("Please enter your name")
            return null
        }

        Setsaving(true)

        const res = await axo.post(API_URL + "auth/profile/update", userData, {
            headers: {
                'Authorization': `Bearer ${user?.token}`
            }
        })

        console.log("SaveInfo", res)

        if (res?.data?.success) {
            toast.success("Profile updated successfully")
            handleEditCancel()
        }

        Setsaving(false)

    }

    const SaveImage = async (e) => {

        console.log(e)

        const bodyFormData = new FormData();

        bodyFormData.append("image", e.target.files[0]);

        axios({
            method: "post",
            url: API_URL + "auth/profile/update-image",
            data: bodyFormData,
            headers: {
                "Content-Type": "multipart/form-data",
                'Authorization': `Bearer ${user?.token}`
            },
        })
            .then(function (response) {
                //handle success
                console.log(response);
                LoadProfile()
                toast.success("Profile image updated successfully")
            })
            .catch(function (response) {
                //handle error
                console.log(response);
                toast.error("Failed to update profile image")
            });

    }

    return (
        <div>
            <form className='flex flex-col flex-wrap gap-y-5 w-full'>

                <label className="text-base font-medium text-gray-500 mt-5" htmlFor='firstName'>Profile Image</label>

                <img
                    className='w-16 h-16 rounded-full p-2.5 bg-[#F7F7F7] object-cover'
                    src={`${IMAGE_URL}${userData?.avatar}`}
                    alt='user'
                    decoding='async'
                    loading='lazy'
                />

                <input
                    placeholder="Upload new image"
                    class="block w-full mb-5 text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                    id="default_size"
                    type="file"
                    name='image'
                    onChange={SaveImage}
                    disabled={onEdit}
                />




                <div className='flex flex-col flex-wrap gap-y-2.5 w-full '>
                    <label className="text-base font-medium text-gray-500" htmlFor='firstName'>Name</label>
                    <input
                        className='text-black/60 text-sm font-semibold placeholder:text-black/60 placeholder:text-sm placeholder:font-semibold border border-gray-400 outline-none rounded py-2.5 px-2.5 '
                        type='text'
                        name='Name'
                        placeholder='Enter the Name'
                        disabled={onEdit}
                        value={userData?.name}
                        onChange={e => SetuserData({ ...userData, ...{ name: e.target.value } })}

                    />
                </div>

                <div className='flex flex-col flex-wrap w-full'>
                    <span className="text-base font-medium text-gray-500">Gender</span>

                    <div className='flex flex-row flex-wrap gap-5 mt-5'>
                        <div
                            onClick={() => SetuserData({ ...userData, ...{ gender: 'Male' } })}
                            className='flex flex-row flex-wrap items-center gap-2.5'
                            disabled={onEdit}
                        >
                            <input checked={userData?.gender == "Male" ? true : false} className="w-4 h-4" type='radio' name='' disabled={onEdit} />
                            <label className="text-[15px] font-medium text-black/60" htmlFor=''>Male</label>
                        </div>
                        <div
                            onClick={() => SetuserData({ ...userData, ...{ gender: 'Female' } })}
                            className='flex flex-row flex-wrap items-center gap-2.5'
                        >
                            <input checked={userData?.gender == "Female" ? true : false} className="w-4 h-4" type='radio' name='' disabled={onEdit} />
                            <label className="text-[15px] font-medium text-black/60" htmlFor=''>Female</label>
                        </div>

                        <div
                            onClick={() => SetuserData({ ...userData, ...{ gender: 'Other' } })}
                            className='flex flex-row flex-wrap items-center gap-2.5'
                        >
                            <input checked={userData?.gender == "Other" ? true : false} className="w-4 h-4" type='radio' name='' disabled={onEdit} />
                            <label className="text-[15px] font-medium text-black/60" htmlFor=''>Other</label>
                        </div>
                    </div>

                </div>

                <div className='flex flex-col flex-wrap gap-y-2.5 w-full'>
                    <label className="text-base font-medium text-gray-500" htmlFor=''>Date Of Birth</label>
                    <input
                        className='text-black/60 text-sm font-semibold placeholder:text-black/60 placeholder:text-sm placeholder:font-semibold border border-gray-400 outline-none rounded py-2.5 px-2.5'
                        type='date'
                        name='dateOfBirth'
                        value={userData?.dob}
                        onChange={e => SetuserData({ ...userData, ...{ dob: e.target.value } })}
                        disabled={onEdit}
                    />
                </div>


                {userData?.email &&
                    (<div className='flex flex-col flex-wrap gap-y-2.5 w-full'>
                        <label className="text-base font-medium text-gray-500" htmlFor="">Email</label>
                        <input
                            className='text-black/60 text-sm font-semibold placeholder:text-black/60 placeholder:text-sm placeholder:font-semibold border border-gray-400 outline-none rounded py-2.5 px-2.5'
                            type='email'
                            name='email'
                            placeholder='Enter Your Email Address'
                            disabled={ true }
                            value={userData?.email}

                        />
                    </div>)
                }

                {userData?.phone && (

                    <div className='flex flex-col flex-wrap gap-y-2.5 w-full'>
                        <label className="text-base font-medium text-gray-500" htmlFor="">Mobile number/ Registered Mobile Number</label>
                        <input
                            className='text-black/60 text-sm font-semibold placeholder:text-black/60 placeholder:text-sm placeholder:font-semibold border border-gray-400 outline-none rounded py-2.5 px-2.5'
                            type='text'
                            name='number'
                            placeholder='Enter Your Phone Number'
                            disabled={true}
                            value={userData?.phone}
                        />
                    </div>
                )}

                {!onEdit && (
                    <div className='flex flex-row flex-wrap gap-5'>
                        <button
                            className='bg-red-500 text-white text-base font-medium py-2.5 px-5 w-24 rounded hover:bg-black transition-all duration-300'
                            type='button'
                            onClick={SaveInfo}
                        >
                            {saving ? "Saving..." : "Save"}
                        </button>
                        <button
                            className='bg-black text-white text-base font-medium py-2.5 px-5 w-24 rounded hover:bg-red-500 transition-all duration-300'
                            type='button'
                            onClick={handleEditCancel}
                        >
                            Cancel
                        </button>
                    </div>
                )}

            </form>
        </div>
    );
}
