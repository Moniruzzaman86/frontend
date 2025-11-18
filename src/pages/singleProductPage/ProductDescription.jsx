import React from "react";

function Button({ variation, children }) {
    return <button className={variation} type="button">{children}</button>
}

export default function ProductDescription({ productDetail }) {
    return (
        <div className="flex flex-col flex-wrap w-full">
            <div className="flex flex-row flex-wrap items-center gap-x-8 w-full">
                <Button variation={"text-white text-sm font-medium w-[110px] py-2.5 rounded bg-[#F29120]"}>Specs</Button>
                <Button variation={"text-black text-sm font-medium w-[110px] py-2.5 rounded bg-gray-200 hover:text-white hover:bg-[#F29120] transition-all duration-300"}>Details</Button>
                <Button variation={"text-black text-sm font-medium w-[110px] py-2.5 rounded bg-gray-200 hover:text-white hover:bg-[#F29120] transition-all duration-300"}>Reviews</Button>
                <Button variation={"text-black text-sm font-medium w-[110px] py-2.5 rounded bg-gray-200 hover:text-white hover:bg-[#F29120] transition-all duration-300"}>Q&A</Button>
                <Button variation={"text-black text-sm font-medium w-[110px] py-2.5 rounded bg-gray-200 hover:text-white hover:bg-[#F29120] transition-all duration-300"}>Videos</Button>
            </div>
        </div>
    ); 
}
