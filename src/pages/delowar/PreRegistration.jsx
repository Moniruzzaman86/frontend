import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import * as yup from "yup";
import { API_URL } from "../../assets/api/Api";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object().shape({
    company_name: yup.string().required("Company name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    phone: yup.string().required("Phone number is required"),
    meeting_date: yup.date().required("Meeting date is required"),
});

export default function PreRegistration() {

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
      } = useForm({ resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        setLoading(true); // Start loader
        const payload = {
            ...data,
            meeting_date: new Date(data.meeting_date).toISOString().split("T")[0], // Converts to 'YYYY-MM-DD'
          };

        try {
            const res = await axios.post(`${API_URL}schedule`, payload);
            
            if (res.data.success) {
                toast.success("Schedule created successfully");
            reset();

            }else{
                toast.error(res.data.message);
            }


        } catch (err) {
            toast.error("Error: " + JSON.stringify(err.response?.data?.errors || err.message));
        } finally {
            setLoading(false); // Stop loader
          }

    };

    return (
        <section className="relative top-0 left-0 right-0 w-full py-10">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="flex flex-col flex-wrap w-full">
                    <section className="flex flex-col lg:flex-row items-center justify-between bg-white p-8">
                        {/* Left Side */}
                        <div className="max-w-xl mb-8 lg:mb-0">
                            <h2 className="text-3xl font-bold">
                                Integrate <span className="text-teal-600">Smartphones & Gadgets</span> for <span className="text-orange-500">Corporate</span> Connectivity.
                            </h2>
                            <p className="text-gray-600 mt-4">
                                Use the newest devices and cellphones to improve your business. They
                                facilitate speedier work and connection. Keep up with modern,
                                user-friendly technology for a more seamless business encounter.
                            </p>
                            <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded">
                                Explore
                            </button>
                        </div>

                        {/* Right Side (Form) */}
                        <div className="bg-[#f0fafa] rounded-lg shadow-md p-6 w-full max-w-md">
                            <h3 className="text-xl font-semibold mb-4">Make a schedule</h3>
                            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
                                <input
                                    type="text"
                                    placeholder="Company Name"
                                    className="p-2 border border-gray-300 rounded"
                                    {...register("company_name")}
                                />
                                <p className="text-red-500">{errors.company_name?.message}</p>
                                <input
                                    type="date"
                                    defaultValue="2024-07-27"
                                    className="p-2 border border-gray-300 rounded"
                                    {...register("meeting_date")}

                                />
                                <p className="text-red-500">{errors.meeting_date?.message}</p>
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="p-2 border border-gray-300 rounded"
                                    {...register("email")}

                                />
                                <p className="text-red-500">{errors.email?.message}</p>
                                <input
                                    type="tel"
                                    placeholder="Phone No."
                                    className="p-2 border border-gray-300 rounded"
                                    {...register("phone")}

                                />
                                <p className="text-red-500">{errors.phone?.message}</p>
                                <button
                                    type="submit"
                                    className="mt-2 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 rounded"
                                    disabled={loading}
                                >
                                    {loading ? "Submitting..." : "Submit Now"}
                                </button>
                            </form>
                        </div>
                    </section>

                </div>
            </div>
        </section>
    );
}