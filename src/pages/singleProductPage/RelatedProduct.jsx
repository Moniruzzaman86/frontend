import React from "react";
import SingleProduct from "../../components/singleProductItemDesing/SingleProduct";

export default function RelatedProduct({ product, handleClickTop }) {
    return (
        <div className="flex flex-col flex-wrap w-full">
            <div className="flex flex-col flex-wrap justify-center items-center w-full">
                <h2 className="text-2xl font-bold border-b-2 border-red-500">Related Product</h2>
            </div>
            <div className="grid grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-5 w-full">
                {
                    product && product.map((product) => {
                        return <div className="flex flex-col flex-wrap w-full" key={product.id} onClick={handleClickTop}>
                            <SingleProduct product={product} />
                        </div>
                    })
                }
            </div>
        </div>
    )
}