import React, { useContext, useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import axo from './../../assets/axios/Axios';
import { API_URL } from "../../assets/api/Api";
import { useQuery } from "@tanstack/react-query";
import FooterSection from "../../components/footerSection/FooterSection";
import SingleProduct from "../../components/singleProductItemDesing/SingleProduct";
import { AllBrand } from './../../context/BrandsContext';
import { AllCategorie } from "../../context/CategoriesContext";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import Pagination from "../../components/pagination/Pagination";

const retrieveRegions = async () => {
    const response = await axo.get(`${API_URL}regions`);
    return response.data;
}

const retrieveWarrantys = async () => {
    const response = await axo.get(`${API_URL}warranties`);
    return response.data;
}

const fetchProducts = async (type, randomCategorieORBrand, brandsQuery, minPrice, maxPrice, selectSort, region, warranty, page) => {

    const brandsQuerySlug = brandsQuery ? `&${brandsQuerySlug}` : "";
    const sortQuery = selectSort === "low-to-high" ? "&sort=price_low_to_high"
        : selectSort === "high-to-low" ? "&sort=price_high_to_low"
            : "&sort=latest";
    const minPriceSlug = minPrice ? `&min_price=${minPrice}` : "";
    const maxPriceSlug = maxPrice ? `&max_price=${maxPrice}` : "";
    const regionSlug = region ? `&region=${region}` : "";
    const warrantySlug = warranty ? `&warranty=${warranty}` : "";

    // const response = await axo.get(`${API_URL}${type}${randomCategorieORBrand}${sortQuery}${minPriceSlug}${maxPriceSlug}${brandsQuerySlug}${regionSlug}${warrantySlug}`);
    // return response.data;
    const url = `${API_URL}${type}${randomCategorieORBrand}${sortQuery}${minPriceSlug}${maxPriceSlug}${brandsQuerySlug}${regionSlug}${warrantySlug}&page=${page}`;
    const response = await axo.get(url);
    return response.data;
}

export default function CategoriePage() {

    const { TbCurrencyTaka } = ReactIcons;
    const { randomCategorieORBrand } = useParams();

    const [type, setType] = useState("");
    const [products, setProducts] = useState([]);
    const [selectSort, setSelectSort] = useState("select-sort");
    const [selectedBrands, setSelectedBrands] = useState(new Set());
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(100000);
    const [region, setRegion] = useState("");
    const [warranty, setWarranty] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const brands = useContext(AllBrand);
    const categories = useContext(AllCategorie);

    const navigate = useNavigate();
    const location = useLocation();

    const { data: regions } = useQuery({
        queryKey: ["regions"],
        queryFn: retrieveRegions,
    });

    const { data: warrantys } = useQuery({
        queryKey: ["warrantys"],
        queryFn: retrieveWarrantys,
    });
    const brandsQuery = [...selectedBrands].map(brand => `brands=${brand}`).join('&');
    const isCategory = categories && categories.some(category => category.category_slug === randomCategorieORBrand);

    useEffect(() => {
        if (isCategory) {
            setType('category?slug=');
        } else {
            setType('brand?slug=');
        }
    }, [categories, randomCategorieORBrand]);

    const { data, isSuccess } = useQuery({
        queryKey: ["products", randomCategorieORBrand, selectSort, brandsQuery, minPrice, maxPrice, region, warranty, currentPage],
        queryFn: () => fetchProducts(type, randomCategorieORBrand, minPrice, brandsQuery, maxPrice, selectSort, region, warranty, currentPage),
    });

    useEffect(() => {
        if (isSuccess && data) {
            setProducts(data.data);
            setTotalPages(data.last_page); 
        }
    }, [data, isSuccess, location.search]);

    useEffect(() => {
        const params = new URLSearchParams();
        if (selectSort !== "select-sort") params.set("sort", selectSort);
        if (minPrice > 0) params.set('min_price', minPrice);
        if (maxPrice < 100000) params.set('max_price', maxPrice);
        selectedBrands.forEach(brand => params.append('brands', brand));
        if (region) params.set("region", region);
        if (warranty) params.set("warranty", warranty);

        navigate(`${location.pathname}?${params.toString()}`);
    }, [selectSort, minPrice, maxPrice, selectedBrands, region, warranty, navigate, location.pathname]);

    const handleBrandCheckboxChange = (e) => {
        const brandName = e.target.value.toLowerCase();
        const isChecked = e.target.checked;
        if (isChecked) {
            if (isCategory) {
                setSelectedBrands(new Set([...selectedBrands, brandName]));
            } else {
                setSelectedBrands(new Set([brandName]));
                navigate(`/shop/${brandName}${location.search}`, { replace: true });
            }
        } else {
            selectedBrands.delete(brandName);
            setSelectedBrands(new Set(selectedBrands));
        }
    };

    const handleSortChange = (e) => {
        setSelectSort(e.target.value);
    }

    const handleMinPriceChange = (e) => {
        setMinPrice(e.target.value);
    }

    const handleMaxPriceChange = (e) => {
        setMaxPrice(e.target.value);
    }

    const handleRegionCheckBoxChange = (e) => {
        const regionSlug = e.target.value;
        setRegion(regionSlug);
    }

    const handleWarrantyCheckBoxChange = (e) => {
        const warrantySlug = e.target.value;
        setWarranty(warrantySlug);
    }

    const formattedCategoryOrBrand = randomCategorieORBrand?.replace(/-/g, ' ');

    return (
        <>
            <section className="relative top-0 left-0 right-0 py-5 w-full">
                <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                    <div className="grid grid-cols-[18.2%_80%] gap-x-6 w-full">

                        <div className="flex flex-col flex-wrap w-full bg-white shadow-sm rounded pb-2.5 shop-page-form">
                            <div className="flex flex-col flex-wrap justify-center items-center py-3.5 bg-red-500 rounded w-full">
                                <span className="text-white text-base font-medium uppercase">{formattedCategoryOrBrand}</span>
                            </div>

                            <div className="flex flex-col flex-wrap px-1 mt-2.5 w-full">
                                <span className="text-lg font-medium tracking-normal leading-normal uppercase">Price</span>
                                <div className="flex flex-row flex-wrap justify-between items-center mt-2.5 w-full">
                                    <div className="flex flex-col flex-wrap w-[40%] relative">
                                        <span className=" absolute top-[25%] left-[1%]"><TbCurrencyTaka className="text-lg" /></span>
                                        <input className="block outline-none border-2 border-black ps-4 pe-1 py-1 rounded w-full text-base font-medium" type="number" min="0" max="100000" value={minPrice} onChange={handleMinPriceChange} />
                                    </div>
                                    <span className="text-base font-medium">To</span>
                                    <div className="flex flex-col flex-wrap w-[40%] relative">
                                        <span className=" absolute top-[25%] left-[1%]"><TbCurrencyTaka className="text-lg" /></span>
                                        <input className="block outline-none border-2 border-black ps-4 pe-1 py-1 rounded w-full text-base font-medium" type="number" min="0" max="100000" value={maxPrice} onChange={handleMaxPriceChange} />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col flex-wrap mt-2.5 px-1 w-full">
                                <span className="text-lg font-medium">Brands</span>
                                <form className="flex flex-col flex-wrap mt-1 gap-y-2.5 w-full">
                                    {brands && brands.map((brand) => (
                                        <div className="flex flex-row flex-wrap items-center gap-x-2.5" key={brand.id}>
                                            <input
                                                name={brand.brand_name}
                                                type="checkbox"
                                                value={brand.brand_name}
                                                onChange={handleBrandCheckboxChange}
                                            />
                                            <label className="text-base font-medium" htmlFor={brand.brand_name}>{brand.brand_name}</label>
                                        </div>
                                    ))}
                                </form>
                            </div>

                            <div className="flex flex-col flex-wrap mt-2.5 px-1 w-full">
                                <span className="text-lg font-medium">Region</span>
                                <form className="flex flex-col flex-wrap mt-1 gap-y-2.5 w-full">
                                    {regions && regions.map((region) => (
                                        <div className="flex flex-row flex-wrap items-center gap-x-2.5" key={region.id}>
                                            <input
                                                name={region.region_name}
                                                type="checkbox"
                                                value={region.region_slug}
                                                onChange={handleRegionCheckBoxChange}
                                            />
                                            <label className="text-base font-medium" htmlFor={region.region_name}>{region.region_name}</label>
                                        </div>
                                    ))}
                                </form>
                            </div>

                            <div className="flex flex-col flex-wrap mt-2.5 px-1 w-full">
                                <span className="text-lg font-medium">Warranty</span>
                                <form className="flex flex-col flex-wrap mt-1 gap-y-2.5 w-full">
                                    {warrantys && warrantys.map((warranty) => (
                                        <div className="flex flex-row flex-wrap items-center gap-x-2.5" key={warranty.id}>
                                            <input
                                                name={warranty.warranty_duration}
                                                type="checkbox"
                                                value={warranty.warranty_slug}
                                                onChange={handleWarrantyCheckBoxChange}
                                            />
                                            <label className="text-base font-medium" htmlFor={warranty.warranty_duration}>{warranty.warranty_duration}</label>
                                        </div>
                                    ))}
                                </form>
                            </div>

                        </div>

                        <div className="flex flex-col flex-wrap w-full">
                            <div className="flex flex-row flex-wrap justify-between items-center">
                                <div className="flex flex-col flex-wrap">
                                    <b className="flex flex-row items-center gap-x-1.5 text-lg">
                                        {products.length} items in <span className="text-red-500 uppercase">{formattedCategoryOrBrand}</span>
                                    </b>
                                </div>
                                <select
                                    className="flex flex-col flex-wrap px-2.5 py-3.5 rounded text-sm font-medium border-2 bg-white/50"
                                    value={selectSort}
                                    onChange={handleSortChange}
                                >
                                    <option value="select-sort">Select Sort</option>
                                    <option value="low-to-high">Sort by price: low to high</option>
                                    <option value="high-to-low">Sort by price: high to low</option>
                                    <option value="latest">Sort by latest</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-4 gap-2.5 mt-5 w-full">
                                {products.map((product) => (
                                    <SingleProduct key={product.product_name} product={product} />
                                ))}
                            </div>

                            <div className="flex flex-col flex-wrap justify-end items-end w-full mt-5">
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={handlePageChange}
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
