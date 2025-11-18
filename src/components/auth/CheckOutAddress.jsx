import React, { useEffect, useState } from "react";
import Field from "../field/Field";
import { useForm } from "react-hook-form";
import axo from './../../assets/axios/Axios';
import { useQuery } from "@tanstack/react-query";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { API_URL } from "../../assets/api/Api";
import { useAuthContext } from "../../context/AuthContext";

const retrieveDivisions = async () => {
    const response = await axo.get("https://bdapi.editboxpro.com/api/divisions");
    return response.data;
}

const retrieveDistricts = async (divisionName) => {
    const response = await axo.get(`https://bdapi.editboxpro.com/api/districts/${divisionName}`);
    return response.data;
}



export default function CheckOutAddress({ setAddressesStep, setStep, OnAddNewAddress }) {
    const [selectedDivisionValue, setSelectedDivisionValue] = useState("");
    const [selectedDistrictsValue, setSelectedDistrictsValue] = useState("");
    const [formValueProcess, setFormValueProcess] = useState(false);
    const [formValue, setFormValue] = useState({
        name: "",
        phone: "",
        pincode: "",
        location: "",
        area: "",
        state: "",
        city: "",
        landmark: "",
        alternativePhone: "",
        addressType: "",
    });

    const { user } = useAuthContext();
    

    const { data: divisions } = useQuery({
        queryKey: ["divisions"],
        queryFn: retrieveDivisions,
    });

    const { data: districts } = useQuery({
        queryKey: ["districts", selectedDivisionValue],
        queryFn: () => retrieveDistricts(selectedDivisionValue),
        enabled: !!selectedDivisionValue,
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const submitForm = async (formData) => {
        try {
            // setFormValue(formData); 
            // setFormValueProcess(true);

            console.log(formData)

            let payload = {...formData, ...{
                address:formData?.area,
                address_type: formData?.addressType,
                zip_code: formData?.pincode
            }}

            const res = await axo.post(API_URL + 'customer/address/add', payload, {
                headers: {
                    'Authorization': `Bearer ${user?.token}`
                }
            })

            console.log(res)

            if(res?.data){
                OnAddNewAddress()
            }

            console.log(formData)
        } catch (error) {
            console.error("Form submission error:", error);
        }
    };

    const handleDivisionChange = (e) => {
        setSelectedDivisionValue(e.target.value);
        setSelectedDistrictsValue("");
    };

    const handleFormEdit = () => {
        setFormValueProcess(false);
    };
    return (
        <div className="flex flex-col flex-wrap w-full">
            {!formValueProcess ? (
                <form onSubmit={handleSubmit(submitForm)} className="grid grid-cols-2 gap-5 w-full">
                    <div>
                        <Field label={"Name"} error={errors.name}>
                            <input
                                className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                                {...register('name', { required: "Name is Required" })}
                                type='text'
                                placeholder='Enter the Name'
                            />
                        </Field>
                    </div>
                    <div>
                        <Field label={"Phone"} error={errors.phone}>
                            <input
                                className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                                {...register('phone', { required: "Phone number is Required" })}
                                type='number'
                                placeholder='Enter the Phone Number'
                            />
                        </Field>
                    </div>
                    <div>
                        <Field label={"Pincode"} error={errors.pincode}>
                            <input
                                className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                                {...register('pincode', { required: "Pincode is Required" })}
                                type='text'
                                placeholder='Enter the Pincode'
                            />
                        </Field>
                    </div>
                    <div>
                        <Field label={"Location"} error={errors.location}>
                            <input
                                className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                                {...register('location', { required: "Location is Required" })}
                                type='text'
                                placeholder='Enter the location'
                            />
                        </Field>
                    </div>
                    <div className="col-span-full">
                        <Field label={"Address (Area & Street)"} error={errors.area}>
                            <input
                                className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-6 px-4 border border-gray-300 outline-none'
                                {...register('area', { required: "Area & Street is Required" })}
                                type='text'
                            />
                        </Field>
                    </div>
                    <div>
                        <Field label={"State"} error={errors.state}>
                            <select
                                className="text-black/80 text-sm font-medium flex flex-col flex-wrap w-full py-2 px-0.5 border border-gray-300 outline-none mt-2"
                                {...register('state', { required: "State is Required" })}
                                value={selectedDivisionValue}
                                onChange={handleDivisionChange}
                            >
                                <option value="">Select a state</option>
                                {divisions?.map((division) => (
                                    <option key={division.division} value={division.name}>
                                        {division.name}
                                    </option>
                                ))}
                            </select>
                        </Field>
                    </div>
                    <div>
                        <Field label={"City/Town"} error={errors.city}>
                            <select
                                className="text-black/80 text-sm font-medium flex flex-col flex-wrap w-full py-2 px-0.5 border border-gray-300 outline-none mt-2"
                                {...register('city', { required: "City/Town is Required" })}
                                value={selectedDistrictsValue}
                                onChange={(e) => setSelectedDistrictsValue(e.target.value)}
                            >
                                <option value="">Select Area</option>
                                {districts?.map((district) => (
                                    <option key={district.district} value={district.name}>
                                        {district.name}
                                    </option>
                                ))}
                            </select>
                        </Field>
                    </div>
                    <div>
                        <Field label={"Landmark"} error={errors.landmark}>
                            <input
                                className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                                {...register('landmark', { required: "Landmark is Required" })}
                                type='text'
                                placeholder='Enter the Landmark'
                            />
                        </Field>
                    </div>
                    <div>
                        <Field label={"Alternative Phone"} error={errors.alternativePhone}>
                            <input
                                className='text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                                {...register('alternativePhone', { required: "Alternative Phone is Required" })}
                                type='text'
                                placeholder='Enter the Alternate Phone'
                            />
                        </Field>
                    </div>
                    <div className="col-span-full">
                        <Field label={"Address Type"} error={errors.addressType}>
                            <div className="flex flex-row flex-wrap items-center gap-x-3.5 mt-3.5">
                                <div className="flex flex-row flex-wrap gap-x-1.5">
                                    <input
                                        {...register('addressType', { required: "Address Type is Required" })}
                                        type='radio'
                                        value='home'
                                    />
                                    <span className="text-sm font-medium text-black/80 uppercase">Home</span>
                                </div>
                                <div className="flex flex-row flex-wrap gap-x-1.5">
                                    <input
                                        {...register('addressType', { required: "Address Type is Required" })}
                                        type='radio'
                                        value='office'
                                    />
                                    <span className="text-sm font-medium text-black/80 uppercase">Office</span>
                                </div>
                            </div>
                        </Field>
                    </div>
                    <div className="col-span-full">
                        <Field>
                            <div className="flex flex-row flex-wrap gap-x-5">
                                <button className="bg-black border border-black text-white py-2 px-5 w-[100px]" type="submit">Save</button>
                                <button className="border border-red-500 text-red-500 py-2 px-5 w-[100px] transition-all duration-300 hover:bg-red-500 hover:text-white" type="button" onClick={() => setAddressesStep(1)}>Cancel</button>
                            </div>
                        </Field>
                    </div>
                </form>
            ) : (
                <div className="flex flex-row flex-wrap items-center justify-between w-full">
                    <div className="flex flex-row flex-wrap items-center gap-x-2.5">
                        <span>
                            <IoCheckmarkCircleOutline className="text-3xl text-green-400" />
                        </span>
                        <span>{`${formValue.area}, ${formValue.city}, ${formValue.state}`}</span>
                    </div>
                    <div>
                        <button className="border border-red-500 text-red-500 px-3.5 py-1 text-base font-medium" type="button" onClick={handleFormEdit}>Change</button>
                    </div>
                </div>
            )}
        </div>

    );
}
