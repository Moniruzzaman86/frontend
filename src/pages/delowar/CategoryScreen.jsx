import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";
import axo from "../../assets/axios/Axios";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import Breadcrum from "../../components/breadcrum/Breadcrum";
import Carousel from "react-multi-carousel";
import WatchImage from "./../../../public/images/delowar/watch.png"
import DetailsButton from "../../components/delowar/DetailsButton";
import { BsBank } from "react-icons/bs";
import { BiCalculator, BiCartDownload, BiChevronRight, BiChevronDown, BiFilter, BiGift, BiMoney, BiStar } from "react-icons/bi";
import RelatedProduct from "../singleProductPage/RelatedProduct";
import ProductDescription from "../singleProductPage/ProductDescription";
import { useCart } from "../../context/CartContext";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { HiArrowRightOnRectangle } from "react-icons/hi2";
import { FiMinus } from "react-icons/fi";
import { FaBuildingCircleCheck, FaHelmetSafety, FaListCheck, FaPlus, FaSquare } from "react-icons/fa6";
import ProSpec from "../../components/delowar/ProSpec";
import Dropdown from 'react-dropdown';
import _ from 'lodash'
import CatImage from "./../../../public/images/cat.png"
import ProductList from "../../components/delowar/ProductList";
import { FaGlobe, FaListUl, FaSearch } from "react-icons/fa";
import axios from "axios";

const retrieveProducts = async () => {
    const response = await axo.get(`${API_URL}products`);
    return response.data;
}

const retrieveCats = async () => {
    const response = await axo.get(`${API_URL}categories`);
    return response.data;
}

const retrieveSubCats = async () => {
    const response = await axo.get(`${API_URL}subcategories`);
    return response.data;
}

const retrieveBrands = async () => {
    const response = await axo.get(`${API_URL}brands`);
    return response.data;
}

const retrieveRegion = async () => {
    const response = await axo.get(`${API_URL}regions`);
    return response.data;
}

const retrieveWarranties = async () => {
    const response = await axo.get(`${API_URL}warranties`);
    return response.data;
}

function RemoveEmptyDataFromObj(obj) {
    return Object.entries(obj)
      .filter(([_, v]) => v != null)
      .reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {});
  }

export default function CategoryScreen() {

    let [searchParams, setSearchParams] = useSearchParams();

    const [products, Setproducts] = useState([])
    const [totalData, SettotalData] = useState(0)
    const [loading, Setloading] = useState(false)

    const [searchData, setsearchData] = useState({
        search:searchParams.get('search'),
        page:searchParams.get('page') || 1,
        catIds:searchParams.get('catIds'),
        subcatIds:searchParams.get('subcatIds'),
        brandIds:searchParams.get('brandIds'),
        regionIds:searchParams.get('regionIds'),
        warrantyIds:searchParams.get('warrantyIds'),
        minPrice:searchParams.get('minPrice'),
        maxPrice:searchParams.get('maxPrice'),
        sort:searchParams.get('sort'),
        inStock:searchParams.get('inStock'),
        outStock:searchParams.get('outStock'),
      })

    console.log("searchParams.get('catIds')", searchParams.get('catIds'), searchData.catIds)

    const UpdateSearchData = (data) => {
        let newData = JSON.parse(JSON.stringify(searchData ? searchData : {}))
        newData.page = 1
        setSearchParams(RemoveEmptyDataFromObj({...newData, ...data}), {preventScrollReset:true})
        setsearchData(newData ? {...newData, ...data} : data)
    }

    useEffect(() => {

        LoadData()

        document.getElementById("searchResult").scrollIntoView({
            behavior: 'smooth'
        })

    }, [searchData])

    const LoadData = async () => {

        Setloading(true)
    
        const {search, page, catIds, brandIds, regionIds, warrantyIds, minPrice, maxPrice, sort, inStock, outStock, subcatIds} = searchData
    
        let url = `filter-products?page=${page || 1}`
    
        if (sort) url += `&sort=${sort}`
        if (search) url += `&search=${search}`
        if (catIds) url += `&cat_ids=${catIds}`
        if (subcatIds) url += `&subcat_ids=${subcatIds}`
        if (brandIds) url += `&brand_ids=${brandIds}`
        if (regionIds) url += `&region_ids=${regionIds}`
        if (warrantyIds) url += `&warranty_ids=${warrantyIds}`
        if(inStock){
            url += `&in_stock=true`
        }else if(outStock){
            url += `&out_stock=true`
        }
        if (minPrice && maxPrice) url += `&min_price=${minPrice}&max_price=${maxPrice}`
    
        const res = await axios.get(API_URL+url)
    
        console.log("res", res)
    
        if(res){
            Setproducts(res.data?.data)
            SettotalData(res.data?.total)
        }
    
        Setloading(false)
    
    }


    // const { data: products } = useQuery({
    //     queryKey: ["retrieveProducts"],
    //     queryFn: retrieveProducts,
    // });

    const { data: cats } = useQuery({
        queryKey: ["retrieveCats"],
        queryFn: retrieveCats,
    });
    const { data: subCats } = useQuery({
        queryKey: ["retrieveSubCats"],
        queryFn: retrieveSubCats,
    });
    const { data: brands } = useQuery({
        queryKey: ["retrieveBrands"],
        queryFn: retrieveBrands,
    });
    const { data: regions } = useQuery({
        queryKey: ["retrieveRegion"],
        queryFn: retrieveRegion,
    });
    const { data: warrantys } = useQuery({
        queryKey: ["retrieveWarranties"],
        queryFn: retrieveWarranties,
    });



    const options = [
        {value:'latest', label:'Latest'},
        {value:'price_low_to_high', label:'Price Low to High'},
        {value:'price_high_to_low', label:'Price High to Low'},
        // 'Latest', 'Price Low to High', 'Price High to Low',
    ];
      
    const defaultOption = searchParams.get('sort') ? options.find(ele => ele.value == searchParams.get('sort')) : options[0];

    const onSelect = (e) => {
        console.log(e)
        UpdateSearchData({sort:e.value})
    }

    const OnSelectCat = (fieldName, id) => {

        const data = JSON.parse(JSON.stringify(searchData[fieldName]))?.split(",") || []

        console.log(data)

        const index = data?.findIndex(ele => ele == id)

        if(index > -1) {
            data.splice(index, 1)
        }else{
            data.push(id)
        }

        console.log(data)

        UpdateSearchData({[fieldName]:data.toString()})

    }

    const SearchResult = () => {
        return(
            <div 
                className="flex flex-row items-center justify-between" 
                style={{
                    padding:"10px 15px",
                    background:"#f5f5f5",
                    borderRadius:10,
                    marginBottom:30,
                    marginTop:30,
                    cursor:'pointer',
                    display:'flex',
                    flexWrap:'wrap',
                }}
            >
                <h1>Products ({totalData} items found)</h1>
                <div className="flex flex-row items-center justify-between" >
                    <h1 style={{marginRight:10}} >Sort By</h1>
                    <Dropdown options={options} onChange={onSelect} value={defaultOption} placeholder="Select an option" />

                </div>
            </div>
        )
    }
    

    return (
        <>
            <section className="relative top-0 left-0 right-0 py-5 w-full">

                

                <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                    <div className="flex flex-col flex-wrap w-full">

                        {/* <Breadcrum product={productDetails && productDetails[0]} /> */}

                        

                        <img
                            src={CatImage}
                            style={{
                                width:'100%',
                                marginBottom:30
                            }}
                        />

                        <h1>Tablet Price in Bangladesh</h1>

                        <h1 className="my-4" style={{fontWeight:'bold'}} >Tablet price starts from BDT 10500 to BDT 210000 in Bangaldesh.</h1>

                        <div style={{display:'flex', flexDirection:'row', flexWrap:'wrap', gap:10, margin:"20px 0px"}} >
                            {[1,1,1,1,11,1,1,1,11,1,1,1,11,1,1,1,11,1,1,1,1,].map(ele => 

                                <div
                                    style={{
                                        padding:"5px 15px",
                                        border:'1px solid #ff0000',
                                        borderRadius:20,
                                        cursor:'pointer',
                                        display:'inline-block',
                                        fontSize:'12px',
                                    }}
                                >
                                    Daily Deals
                                </div>

                            )}
                        </div>

                        <div className="md:hidden lg:block" >
                            <SearchResult />
                        </div>

                        <div className="grid grid-cols-4 gap-4 w-full">
                            <div className="shadow md:col-span-4 sm:col-span-4 lg:col-span-1" style={{padding:20}} >
                                <div className="flex flex-row items-center justify-between" style={{color:"#ff0000"}} >
                                    <div className="flex flex-row items-center" >
                                        <FaListUl />
                                        <h1 style={{marginLeft:10}} >Filters</h1>
                                    </div>
                                    <div
                                        style={{cursor: "pointer"}}
                                        onClick={() => {
                                            setSearchParams({})
                                            setsearchData({
                                                search:"",
                                                page:1,
                                                catIds:"",
                                                brandIds:"",
                                                regionIds:"",
                                                warrantyIds:"",
                                                minPrice:"",
                                                maxPrice:"",
                                                sort:"latest",
                                            })
                                        }}
                                    >
                                        <h1 style={{fontSize:12}} >Reset</h1>
                                    </div>
                                </div>
                                <div style={{height:1, background:'#ff0000', margin:"10px 0px"}} />
                                <div>
                                    <div>
                                        <TextInput 
                                            icon={<FaSearch color="#ff0000" />}
                                            title={"Search"}
                                            onChange={e => UpdateSearchData({search: e.target.value})}
                                            value={searchData.search}
                                        />
                                    </div>
                                    <div>
                                        <Accordion 
                                            icon={<FaSquare color="#ff0000" />}
                                            title={"Cateogry"}
                                            data={cats}
                                            fieldName={"category_name"}
                                            selectedIds={searchData?.catIds || ""}
                                            OnSelect={(id) => OnSelectCat('catIds', id)}

                                        />
                                    </div>
                                    <div style={{marginTop:30}} >
                                        <h1>Price Range</h1>
                                        <div
                                            style={{
                                                padding:"10px 15px 10px 20px",
                                                borderRadius:30,
                                                marginTop:10,
                                                maxWidth:"100%",
                                            }}
                                            className="shadow flex flex-row"
                                        >
                                            <input 
                                                placeholder="Min Price"
                                                type="number"
                                                style={{
                                                    display:'flex',
                                                    flex:1,
                                                    maxWidth:"45%",
                                                    marginRight:10,
                                                    border:"1px solid #ddd",
                                                    paddingLeft:10
                                                }}
                                                value={searchData.minPrice}
                                                onChange={(e) => UpdateSearchData({minPrice:e.target.value})}
                                            />
                                            -
                                            <input 
                                                placeholder="Min Price"
                                                type="number"
                                                style={{
                                                    display:'flex',
                                                    flex:1,
                                                    maxWidth:"45%",
                                                    marginLeft:10,
                                                    border:"1px solid #ddd",
                                                    paddingLeft:10
                                                }}
                                                value={searchData.maxPrice}
                                                onChange={(e) => UpdateSearchData({maxPrice:e.target.value})}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <Accordion 
                                            icon={<FaListCheck color="#ff0000" />}
                                            title={"Avaliability"}
                                            data={[
                                                {id:"inStock", title:'In Stock'},
                                                {id:"outStock", title:'Out of Stock'},
                                            ]}
                                            fieldName="title"
                                            selectedIds={
                                                searchData?.inStock && searchData?.outStock ? "inStock,outStock" :
                                                searchData?.inStock ? "inStock" :
                                                searchData?.outStock ? "outStock" :
                                                ""
                                            }
                                            OnSelect={(id) => UpdateSearchData({[id]:!searchData[id]})}
                                        />
                                    </div>
                                    <div>
                                        <Accordion 
                                            icon={<FaBuildingCircleCheck color="#ff0000" />}
                                            title={"Brand"}
                                            data={brands}
                                            fieldName="brand_name"
                                            selectedIds={searchData?.brandIds || ""}
                                            OnSelect={(id) => OnSelectCat('brandIds', id)}
                                        />
                                    </div>
                                    <div>
                                        <Accordion 
                                            icon={<FaGlobe color="#ff0000" />}
                                            title={"Region"}
                                            data={regions}
                                            fieldName="region_name"
                                            selectedIds={searchData?.regionIds || ""}
                                            OnSelect={(id) => OnSelectCat('regionIds', id)}
                                        />
                                    </div>
                                    <div>
                                        <Accordion 
                                            icon={<FaHelmetSafety color="#ff0000" />}
                                            title={"Warranties"}
                                            data={warrantys}
                                            fieldName="warranty_duration"
                                            selectedIds={searchData?.warrantyIds || ""}
                                            OnSelect={(id) => OnSelectCat('warrantyIds', id)}
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            <div id='searchResult' className="lg:col-span-3 md:col-span-4 sm:col-span-4">

                                <div className="lg:hidden md:block" >
                                    <SearchResult />
                                </div>

                                <ProductList 
                                    products={products}
                                    numberOfColumn={4}
                                />

                                {totalData > 0 &&
                                    <div className="flex flex-row mt-5 " >
                                        {_.times(totalData/24).map(ele => 
                                            <button 
                                                className="shadow"
                                                onClick={() => UpdateSearchData({page: ele + 1})}
                                                style={{
                                                    height:40,
                                                    width:40,
                                                    borderRadius:25,
                                                    marginRight:10,
                                                    display:'flex',
                                                    justifyContent:'center',
                                                    alignItems:'center',
                                                    backgroundColor: searchData.page == ele + 1 ? '#ff0000' : '#fff',
                                                    color:searchData.page == ele + 1 ? '#fff' : '#555',
                                                    fontSize:12,
                                                    fontWeight:'bold'
                                                }}
                                            >
                                                {ele + 1}
                                            </button>
                                        )}
                                    </div>
                                }
                            </div>
                        </div>

                        

                    </div>
                </div>
            </section>
        </>
    );
}


const TextInput = ({icon, title, onChange, value}) => {
    return(
        <div
            style={{
                
                margin:"30px 0px 0px",
            }}
        >
            {title && <h1 style={{margin:"0px 0px 10px 10px"}} >{title}</h1>}
            <div 
                style={{
                    padding:"5px 15px 5px 20px",
                    borderRadius:30,
                    cursor:'pointer',
                    display:'flex',
                    flexDirection:'row',
                    alignItems:'center',
                    alignItems:'center',
                }}
                className="shadow" 

            >
                <>{icon}</>
                <input 
                    type="text" 
                    placeholder="Search for products"
                    style={{
                        marginLeft:10,
                        width:'100%',
                        padding:5,
                        border:0,
                        outline:'none'
                    }}
                    onChange={onChange}
                    value={value}
                />
                {/* <BiChevronDown 
                    fontSize={20}
                    color={"#ff0000"}
                /> */}
            </div>
        </div>
    )
}

const Accordion = ({icon, title, data, fieldName, selectedIds, OnSelect}) => {
    const [open, Setopne] = useState(true)
    console.log("selectedIds", selectedIds, selectedIds?.split(","))
    return(
        <div
            style={{
                
                margin:"30px 0px 0px",
            }}
        >
            {title && <h1 style={{margin:"0px 0px 10px 10px"}} >{title}</h1>}
            <div
                style={{
                    

                }}

            >
                <div 
                    style={{
                        padding:"5px 15px 5px 20px",
                        borderRadius:30,
                        cursor:'pointer',
                        display:'flex',
                        flexDirection:'row',
                        alignItems:'center',
                        alignItems:'center',
                    }}
                className="shadow" 

                    onClick={() => Setopne(!open)}
                >
                    <>{icon}</>
                    <h1
                        style={{
                            marginLeft:10,
                            width:'100%',
                            padding:5,
                            border:0,
                            outline:'none'
                        }}
                    >
                        Select {title}
                    </h1> 
                    <BiChevronDown 
                        fontSize={25}
                        color={"#ff0000"}
                    />
                </div>
                {open &&
                    <div 
                        style={{
                            padding:"10px 25px",
                            borderRadius:10,
                            marginTop:5
                        }} 
                        className="shadow" 
                    >
                        {data?.map(ele =>{
                            const checked =  selectedIds && selectedIds?.split(",")?.find(innerEle => innerEle == ele?.id) ? true : false
                            return(
                                <div 
                                    className="flex flex-row items-center" 
                                    onClick={() => OnSelect(ele?.id)}
                                >
                                    <input 
                                        type='checkbox'
                                        checked={checked}
                                    />
                                    <h1 className="ml-3" >{ele[fieldName]}</h1>
                                </div>
                            )
                        })}
                    </div>
                }
            </div>
        </div>
    )
}