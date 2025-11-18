import React from "react";
import { IMAGE_URL } from "../../assets/api/Api";

export default function ImageGallery({ images, handleGalleryImageClick }) {
    return (
        <div className="grid grid-cols-4 gap-2.5 mt-2.5 w-full h-[120px]">
            {
                images && images.map((item) => (
                    <div className="flex flex-col flex-wrap w-full border cursor-pointer" key={item.id} onClick={() => handleGalleryImageClick(item.product_image)}>
                        <img className="m-auto w-[80%] h-[80%]"  src={`${IMAGE_URL}${item.product_image}`} alt="" />
                    </div>
                ))
            }
        </div>
    );
}
