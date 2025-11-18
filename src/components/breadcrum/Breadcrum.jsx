import React from "react";
import { Link } from "react-router-dom";
import { ReactIcons } from "../../assets/lib/ReactIcons";
import AskQuestion from "../askQuestion/AskQuestion";
import Compare from "../compare/Compare";
import Share from "../share/Share";

export default function Breadcrum({ product }) {
    const { IoHomeSharp } = ReactIcons;
    return (
        <div className="flex flex-row flex-wrap justify-between items-center">
            <div className="flex flex-row flex-wrap items-center gap-x-2.5">
                <Link to={"/"}>
                    <IoHomeSharp className="text-xl" />
                </Link>
                <span>/</span>
                <Link className="text-base font-medium" to={`/category?catIds=${product && product.category.id}`}>
                    {product && product.category.category_name}
                </Link>
                <span>/</span>
                <Link className="text-base font-medium" to={`/category?brandIds=${product && product.brand.id}`}>
                    {product && product.brand.brand_name}
                </Link>
                <span>/</span>
                <h4 className="text-base font-medium">{product && product.product_name}</h4>
            </div>
            <div className="flex flex-row flex-wrap items-center gap-x-5">
                <Compare />
                <AskQuestion />
                <Share />
            </div>
        </div>
    )
}