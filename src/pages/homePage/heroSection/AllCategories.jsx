import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AllCategorie } from "../../../context/CategoriesContext";

export default function CategoriesSlider() {
    const categories = useContext(AllCategorie);

    return (
        <div className="marquee-container">
            <div className="marquee-content">
                {categories.map((category) => (
                    <div key={category.id} className="marquee-item">
                        <h3 className="text-base font-medium">
                            <Link to={`shop/${category.category_slug}`}>{category.category_name}</Link>
                        </h3>
                    </div>
                ))}
            </div>
        </div>
    );
}
