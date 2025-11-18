import { useQuery } from "@tanstack/react-query";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";
import axo from "../../assets/axios/Axios";
import HorizontalCats from "../../components/delowar/HorizontalCats";
import BannerGrid from "../../components/homenew/BannerGrid";
import FlashSale from "../../components/homenew/FlashSale";
import ProductGridWithBanner from "../../components/homenew/ProductGridWithBanner";
import ShopByBrand from "../../components/homenew/ShopByBrand";
import SixGridSection from "../../components/homenew/SixGridSection";
import HeroSection from "./heroSection/HeroSection";
import { AllCategorie } from "../../context/CategoriesContext";
import { useContext, useMemo } from "react";

const retrieveAllBanners = async () => {
  const response = await axo.get(`${API_URL}banners`);
  console.log("topBannerData", response);
  return response.data;
};

export default function Home() {
  const { data: AllBanners } = useQuery({
    queryKey: ["AllBanners"],
    queryFn: retrieveAllBanners,
  });

  const categories = useContext(AllCategorie);

  const homeCategories = [45,46,47,48,49,50];

  const tabData = useMemo(() => {

    return categories?.length > 0 ? categories?.filter(cat => homeCategories.includes(cat.id)) : [];

  },  [categories]);  

  
  return (
    <>
      <HeroSection />
      <FlashSale />
      <HorizontalCats />
      <FlashSale hideCountdown title="Ready for pre order" url={"preorder"} />
      {tabData?.map((item, index) => (
        <ProductGridWithBanner
          catId={item?.id}
          title={item?.category_name}
          bannerPosition={index % 2 ? "left" : "right"}
          bannerImage={IMAGE_URL + item?.category_image}
        />
      ))}
      <BannerGrid />
      <ShopByBrand />
      <SixGridSection />
    </>
  );
}
