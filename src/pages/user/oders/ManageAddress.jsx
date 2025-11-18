import React, { useEffect, useState } from "react";
import { useAuthContext } from "../../../context/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axo from "../../../assets/axios/Axios";
import { API_URL, IMAGE_URL } from "../../../assets/api/Api";
import UserProfile from "../../accountUserInformationPage/userInfomation/UserProfile";
import LogOut from "./../../accountUserInformationPage/userInfomation/LogOut";
import UserSideBar from "../../accountUserInformationPage/userSlideBar.jsx/UserSileBar";
import moment from "moment";
import { FaLocationPin, FaMap, FaMapPin } from "react-icons/fa6";
import { useForm } from "react-hook-form";
import Modal from "react-modal";
import Field from "../../../components/field/Field";
import { toast } from "react-toastify";

const retrieveDivisions = async () => {
  const response = await axo.get("https://bdapi.editboxpro.com/api/divisions");
  return response.data;
};

const retrieveDistricts = async (divisionName) => {
  const response = await axo.get(
    `https://bdapi.editboxpro.com/api/districts/${divisionName}`
  );
  return response.data;
};

export default function ManageAddress() {
  const [onSearch, setOnSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { user } = useAuthContext();

  const navigate = useNavigate();
  const location = useLocation();

  const [selectedDivisionValue, setSelectedDivisionValue] = useState("");
  const [selectedDistrictsValue, setSelectedDistrictsValue] = useState("");
  const [formValueProcess, setFormValueProcess] = useState(false);
  const [formValue, setFormValue] = useState({
    name: "",
    phone: "",
    zip_code: "",
    location: "",
    address: "",
    state: "",
    city: "",
    landmark: "",
    alternativePhone: "",
    address_type: "",
  });

  const [showAddAddress, setshowAddAddress] = useState(false);

  const [addresses, Setaddresses] = useState([]);

  useEffect(() => {
    LoadAddress();
  }, []);

  const LoadAddress = async () => {
    console.log("user", user);
    try {
      const response = await axo.get(API_URL + "customer/address/list", {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });
      console.log("user", response.data);
      if (response.data?.length > 0) {
        Setaddresses(response.data);
      }else{
        Setaddresses([]);
      }
    } catch (error) {
      console.error("Error fetching addresses:", error);
    }
  };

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
    setValue,
    formState: { errors },
  } = useForm();

  const submitForm = async (formData) => {
    try {
      // setFormValue(formData);
      // setFormValueProcess(true);

      console.log(formData);

      let payload = {
        ...formData,
        ...{
          address: formData?.address,
          address_type: formData?.address_type,
          zip_code: formData?.zip_code,
        },
      };

      let url = API_URL + "customer/address/add";

      if (formValue?.id) {
        url = API_URL + "customer/address/update/" + formValue?.id;
      }

      // return null

      const res = await axo.post(url, payload, {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });

      console.log(res);

      if (res?.data) {
        LoadAddress();
        setshowAddAddress(false);
      }

      console.log(formData);
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  const handleDivisionChange = (e) => {
    setSelectedDivisionValue(e.target.value);
    setSelectedDistrictsValue("");
  };

  const onPressEdit = (ele) => {
    setFormValue(ele);
    setshowAddAddress(true);
    setSelectedDivisionValue(ele?.state);
    setSelectedDistrictsValue(ele?.city);

    console.log("onPressEdit", ele);
  };

  const onPressDelete = async (ele) => {
    let url = API_URL + "customer/address/delete/" + ele?.id;

    try {
      const res = await axo.delete(url, {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });

      if (res?.data) {
        LoadAddress();
        toast.success("Address deleted");
      }
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  console.log("addresses", divisions);

  return (
    <>
      <section className="relative top-0 left-0 right-0 w-full py-10">
        <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
          <div className="flex flex-col flex-wrap w-full pb-10 bg-[#F7F7F7] rounded">
            <h2 className="text-xl font-bold uppercase text-red-500 py-5 px-5">
              ORDERS
            </h2>
            <div className="grid grid-cols-[24.65%_74%] gap-5 w-full">
              <div className="flex flex-col flex-wrap w-full bg-white">
                {/* <UserProfile userData={userData} />
                                <LogOut /> */}
                <UserSideBar />
              </div>
              <div className="flex flex-col flex-wrap w-full bg-white">
                <div className="flex flex-row flex-wrap justify-between items-center py-2.5 px-2.5 w-full border-b-2 border-gray-300">
                  <span className="text-2xl font-bold">My Addresses</span>
                  <form>
                    <div
                      style={{
                        background: "#ff0000",
                        padding: "5px 15px",
                        color: "#fff",
                        fontSize: 16,
                        borderRadius: 20,
                        marginRight: 5,
                        cursor: "pointer",
                      }}
                      onClick={() => setshowAddAddress(true)}
                    >
                      Add New Address
                    </div>
                    {/* <input className="text-black/70 text-sm font-medium placeholder:text-sm placeholder:font-medium placeholder:text-black/70 border border-red-500 px-2.5 py-2.5 outline-none w-[280px]" type="search" value={onSearch} onChange={(e) => setOnSearch(e.target.value)} placeholder="Search" /> */}
                  </form>
                </div>
                <div className="flex flex-row flex-wrap w-full p-5">
                  {addresses?.length > 0 ? (
                    addresses?.map((ele) => (
                      <div
                        style={{
                          borderRadius: 10,
                          border: `1px dashed #000`,
                          padding: 15,
                          maxWidth: 300,
                          marginRight: 10,
                          marginBottom: 10,
                          cursor: "pointer",
                        }}
                      >
                        <h1
                          style={{
                            marginBottom: 10,
                            textTransform: "uppercase",
                          }}
                        >
                          <b>{ele?.address_type}</b>
                        </h1>
                        <h1>
                          {ele?.name} <b>({ele?.address_type})</b>
                        </h1>
                        <h1>{ele?.phone}</h1>
                        <h1>
                          {ele?.address}, {ele?.city} - {ele?.zip_code},{" "}
                          {ele?.state}
                        </h1>

                        <div className="flex flex-row mt-3 justify-end">
                          <div
                            style={{
                              background: "#ff0000",
                              padding: "5px 10px",
                              color: "#fff",
                              fontSize: 10,
                              borderRadius: 20,
                              marginRight: 5,
                              cursor: "pointer",
                            }}
                            onClick={() => onPressEdit(ele)}
                          >
                            Edit
                          </div>
                          <div
                            onClick={() => onPressDelete(ele)}
                            style={{
                              background: "#ddd",
                              padding: "5px 10px",
                              color: "#000",
                              cursor: "pointer",
                              fontSize: 10,
                              borderRadius: 20,
                            }}
                          >
                            Delete
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col flex-wrap w-full">
                      <h2 className="text-center">No Address Added</h2>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Modal
        isOpen={showAddAddress}
        onAfterOpen={() => {}}
        onRequestClose={() => setshowAddAddress(false)}
        style={{
          overlay: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          },
          content: {
            width: 600,
            top: "50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            marginRight: "-50%",
            transform: "translate(-50%, -50%)",
          },
        }}
        contentLabel="Add Review"
      >
        <form
          onSubmit={handleSubmit(submitForm)}
          className="grid grid-cols-2 gap-5 w-full"
        >
          <div>
            <Field label={"Name"} error={errors.name}>
              <input
                className="text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none"
                {...register("name", { required: "Name is Required" })}
                type="text"
                placeholder="Enter the Name"
                value={formValue?.name}
                onChange={(e) =>
                  setFormValue({ ...formValue, name: e.target.value })
                }
              />
            </Field>
          </div>
          <div>
            <Field label={"Phone"} error={errors.phone}>
              <input
                className="text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none"
                {...register("phone", { required: "Phone number is Required" })}
                type="number"
                placeholder="Enter the Phone Number"
                value={formValue?.phone}
                onChange={(e) =>
                  setFormValue({ ...formValue, phone: e.target.value })
                }
              />
            </Field>
          </div>

          <div>
            <Field label={"State"} error={errors.state}>
              <select
                className="text-black/80 text-sm font-medium flex flex-col flex-wrap w-full py-2 px-0.5 border border-gray-300 outline-none mt-2"
                {...register("state", { required: "State is Required" })}
                value={selectedDivisionValue}
                onChange={handleDivisionChange}
              >
                <option value="">Select a state</option>
                {divisions &&
                  divisions?.map((division) => (
                    <option key={division.division} value={division.name}>
                      {division?.name}
                    </option>
                  ))}
              </select>
            </Field>
          </div>
          <div>
            <Field label={"City/Town"} error={errors.city}>
              <select
                className="text-black/80 text-sm font-medium flex flex-col flex-wrap w-full py-2 px-0.5 border border-gray-300 outline-none mt-2"
                {...register("city", { required: "City/Town is Required" })}
                value={selectedDistrictsValue}
                onChange={(e) => setSelectedDistrictsValue(e.target.value)}
              >
                <option value="">Select address</option>
                {districts?.map((district) => (
                  <option key={district.district} value={district.name}>
                    {district.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="col-span-full">
            <Field label={"Address (address & Street)"} error={errors.address}>
              <input
                className="text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-6 px-4 border border-gray-300 outline-none"
                {...register("address", {
                  required: "address & Street is Required",
                })}
                type="text"
                value={formValue?.address}
                onChange={(e) =>
                  setFormValue({ ...formValue, address: e.target.value })
                }
              />
            </Field>
          </div>
          <div className="col-span-full">
            <Field label={"Zip Code"} error={errors.zip_code}>
              <input
                className="text-sm font-normal placeholder:text-sm placeholder:font-normal mt-1.5 py-2 px-4 border border-gray-300 outline-none"
                {...register("zip_code", { required: "zip_code is Required" })}
                type="text"
                placeholder="Enter the zip_code"
                value={formValue?.zip_code}
                onChange={(e) =>
                  setFormValue({ ...formValue, zip_code: e.target.value })
                }
              />
            </Field>
          </div>

          <div className="col-span-full">
            <Field label={"Address Type"} error={errors.address_type}>
              <div className="flex flex-row flex-wrap items-center gap-x-3.5 mt-3.5">
                <div
                  onClick={() => {
                    setValue("address_type", "home");
                    setFormValue({ ...formValue, address_type: "home" });
                  }}
                  className="flex flex-row flex-wrap gap-x-1.5"
                >
                  <input
                    {...register("address_type", {
                      required: "Address Type is Required",
                    })}
                    type="radio"
                    value="home"
                    checked={formValue?.address_type === "home"}
                  />
                  <span className="text-sm font-medium text-black/80 uppercase">
                    Home
                  </span>
                </div>
                <div
                  onClick={() => {
                    setValue("address_type", "office");
                    setFormValue({ ...formValue, address_type: "office" });
                  }}
                  className="flex flex-row flex-wrap gap-x-1.5"
                >
                  <input
                    {...register("address_type", {
                      required: "Address Type is Required",
                    })}
                    type="radio"
                    value="office"
                    checked={formValue?.address_type === "office"}
                  />
                  <span className="text-sm font-medium text-black/80 uppercase">
                    Office
                  </span>
                </div>
              </div>
            </Field>
          </div>
          <div className="col-span-full">
            <Field>
              <div className="flex flex-row flex-wrap gap-x-5">
                <button
                  className="bg-black border border-black text-white py-2 px-5 w-[100px]"
                  type="submit"
                >
                  Save
                </button>
                <button
                  className="border border-red-500 text-red-500 py-2 px-5 w-[100px] transition-all duration-300 hover:bg-red-500 hover:text-white"
                  type="button"
                  onClick={() => setshowAddAddress(false)}
                >
                  Cancel
                </button>
              </div>
            </Field>
          </div>
        </form>
      </Modal>
    </>
  );
}
