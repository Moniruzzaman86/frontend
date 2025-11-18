import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import * as yup from "yup";
import { API_URL } from "../../assets/api/Api";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axo from "../../assets/axios/Axios";
import { useQuery } from "@tanstack/react-query";

const retrieveDivisions = async () => {
    const response = await axo.get("https://bdapi.editboxpro.com/api/divisions");
    return response.data;
}

const retrieveDistricts = async (divisionName) => {
    const response = await axo.get(`https://bdapi.editboxpro.com/api/districts/${divisionName}`);
    return response.data;
}


const schema = yup.object().shape({
    storeName: yup.string().required("Store Name is required"),
    clientName: yup.string().required("Client Name is required"),
    personalPhone: yup
        .string()
        .required("Phone number is required")
        .matches(/^01[3-9]\d{8}$/, "Enter a valid Bangladeshi number"),
    managerPhone: yup.string().nullable(),
    division: yup.string().required("Division is required"),
    district: yup.string().required("District is required"),
    address: yup.string().required("Address is required"),
    coreBusiness: yup.string().required("Select a core business"),
    deliveryDivision: yup.string().required("Division is required"),
    deliveryDistrict: yup.string().required("District is required"),
    deliveryAddress: yup.string().required("Address is required"),
    deliveryPhone: yup
        .string()
        .required("Phone number is required")
        .matches(/^01[3-9]\d{8}$/, "Enter a valid Bangladeshi number"),
});

const toSnakeCase = (obj) =>
    Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [
        key.replace(/([A-Z])/g, "_$1").toLowerCase(),
        value,
      ])
    );

export default function RetailerRequest() {

    


    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const { data: divisions } = useQuery({
        queryKey: ["divisions"],
        queryFn: retrieveDivisions,
    });

    const { data: districts } = useQuery({
        queryKey: ["districts", watch("division")],
        queryFn: () => retrieveDistricts(watch("division")),
        enabled: !!watch("division"),
    });

    const { data: deliveryDistrict } = useQuery({
        queryKey: ["districts", watch("deliveryDivision")],
        queryFn: () => retrieveDistricts(watch("deliveryDivision")),
        enabled: !!watch("deliveryDivision"),
    });

    const onSubmit = async (data) => {
        try {
            const response = await axios.post(`${API_URL}retailer-requests`, toSnakeCase(data));

            if (response.data.success) {
                toast.success("Schedule created successfully");
                reset();

            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            if (error.response?.data?.errors) {
                const backendErrors = error.response.data.errors;
                for (const [key, messages] of Object.entries(backendErrors)) {
          
                  // Show toast for each error
                  toast.error(messages[0]);
                }
              } else {
                toast.error("Something went wrong. Please try again later.");
                console.error(error);
              }
        }
    };

    const handleSameAddress = (e) => {
        const isChecked = e.target.checked;
        if (isChecked) {
            setValue("deliveryDivision", watch("division"));
            setValue("deliveryDistrict", watch("district"));
            setValue("deliveryThana", watch("thana"));
            setValue("deliveryAddress", watch("address"));
        }
    };


    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-6xl mx-auto p-6 bg-white shadow rounded-2xl border border-gray-200">
                    <h2 className="text-2xl font-semibold mb-6">Retailer Request Form</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 border border-gray-200 rounded-2xl p-4">
                        <div>
                            <label className="block mb-1 font-medium">Store Name *</label>
                            <input {...register("storeName")} className="w-full border border-gray-300 rounded-lg p-2" placeholder="Type Store name" />
                            {errors.storeName && <span className="text-red-500 text-sm">{errors.storeName.message}</span>}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Client Name *</label>
                            <input {...register("clientName")} className="w-full border border-gray-300 rounded-lg p-2" placeholder="Type client name" />
                            {errors.clientName && <span className="text-red-500 text-sm">{errors.clientName.message}</span>}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Personal Phone No *</label>
                            <input {...register("personalPhone")} className="w-full border border-gray-300 rounded-lg p-2" placeholder="Ex: 01925460460" />
                            {errors.personalPhone && <span className="text-red-500 text-sm">{errors.personalPhone.message}</span>}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Manager Phone No</label>
                            <input {...register("managerPhone")} className="w-full border border-gray-300 rounded-lg p-2" placeholder="Ex: 01925460460" />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Division *</label>
                            <select {...register("division")} className="w-full border border-gray-300 rounded-lg p-2">
                                <option value="">Select Division</option>
                                {divisions?.map((division) => (
                                   <option key={division.name} value={division.name}>
                                        {division?.name}
                                    </option>
                                ))}
                            </select>
                            {errors.division && <span className="text-red-500 text-sm">{errors.division.message}</span>}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">District *</label>
                            <select {...register("district")} className="w-full border border-gray-300 rounded-lg p-2">
                                <option value="">Select District</option>
                                {districts?.map((district) => (
                                    <option key={district.district} value={district.name}>
                                        {district.name}
                                    </option>
                                ))}
                            </select>
                            {errors.district && <span className="text-red-500 text-sm">{errors.district.message}</span>}
                        </div>

                        <div className="col-span-2">
                        <label className="block mb-1 font-medium">Address *</label>
                            <input {...register("address")} className="w-full border border-gray-300 rounded-lg p-2" placeholder="Type Address" />
                            {errors.address && <span className="text-red-500 text-sm">{errors.address.message}</span>}
                        </div>

                        <div className="col-span-4 mt-2">
                            <label className="block mb-1 font-medium">Core Business *</label>
                            <div className="flex gap-4 border border-gray-300 rounded-lg p-2">
                                {["Smart Phone", "Gadgets", "Television", "Computer & IT"].map((item) => (
                                    <label key={item} className="flex items-center gap-1">
                                        <input type="radio" value={item} {...register("coreBusiness")} /> {item}
                                    </label>
                                ))}
                            </div>
                            {errors.coreBusiness && <span className="text-red-500 text-sm">{errors.coreBusiness.message}</span>}
                        </div>
                    </div>

                    <div className="mt-6 border border-gray-200 rounded-2xl p-4">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Delivery Details</h3>
                            <label className="flex items-center gap-2">
                                <input type="checkbox" onChange={handleSameAddress} /> Same as previous address
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className="block mb-1 font-medium">Division *</label>
                                <select {...register("deliveryDivision")} className="w-full border border-gray-300 rounded-lg p-2">
                                    <option value="">Select Division</option>
                                    {divisions?.map((division) => (
                                        <option key={division.name} value={division.name}>
                                                {division?.name}
                                            </option>
                                        ))}
                                </select>
                                {errors.deliveryDivision && <span className="text-red-500 text-sm">{errors.deliveryDivision.message}</span>}
                            </div>

                            <div>
                                <label className="block mb-1 font-medium">District *</label>
                                <select {...register("deliveryDistrict")} className="w-full border border-gray-300 rounded-lg p-2">
                                    <option value="">Select District</option>
                                    {deliveryDistrict?.map((district) => (
                                    <option key={district.district} value={district.name}>
                                        {district.name}
                                    </option>
                                ))}
                                </select>
                                {errors.deliveryDistrict && <span className="text-red-500 text-sm">{errors.deliveryDistrict.message}</span>}
                            </div>

                            <div className="col-span-2">
                                <label className="block mb-1 font-medium">Address *</label>
                                <input {...register("deliveryAddress")} className="w-full border border-gray-300 rounded-lg p-2" placeholder="Type address here" />
                                {errors.deliveryAddress && <span className="text-red-500 text-sm">{errors.deliveryAddress.message}</span>}
                            </div>

                            <div className="col-span-4">
                                <label className="block mb-1 font-medium">Phone No *</label>
                                <input {...register("deliveryPhone")} className="w-full border border-gray-300 rounded-lg p-2" placeholder="Ex:01925460460" />
                                {errors.deliveryPhone && <span className="text-red-500 text-sm">{errors.deliveryPhone.message}</span>}
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-6">
                        <button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md">
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}