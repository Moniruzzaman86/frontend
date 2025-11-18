import { useContext, useState } from "react";
import { AllCategorie } from "../../context/CategoriesContext";
import { Link } from "react-router-dom";

const MegaMenu = () => {
  const categories = useContext(AllCategorie);

  return (
    <section
      className="relative top-0 left-0 right-0 py-2.5 w-full border-t border-gray-200 shadow-sm bg-[#333333]"
      style={{ zIndex: 99 }}
    >
      <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
        <div className="newCatMenu">
          {categories.slice(0, 10).map((categorie, index) => (
            <div className="menu-main-item" key={index}>
              <Link to={`category?catIds=${categorie.id}`}>
                {categorie.category_name}
              </Link>
              <div className="menu-item">
                {categorie?.sub_categories &&
                  categorie?.sub_categories.map((item) => (
                    <div className="subcat-section">
                      <Link
                        to={`category?subcatIds=${item.id}`}
                        className="menu-item-link"
                      >
                        {item?.subcategory_name}
                      </Link>
                      {item?.grand_categories?.length > 0 && (
                        <div className="menu-item-link grand-children-wrapper">
                          {item?.grand_categories?.map((item, index) => (
                            <div className="subcat-section">
                              <Link className="grand-menu-item-link">
                                {item?.subcategory_name}
                              </Link>
                              {item?.great_grand_categories?.length > 0 && (
                                <div className="menu-item-link grand-children-wrapper">
                                  {item?.great_grand_categories?.map(
                                    (item, index) => (
                                      <Link className="grand-menu-item-link">
                                        {item?.subcategory_name}
                                      </Link>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MegaMenu;
