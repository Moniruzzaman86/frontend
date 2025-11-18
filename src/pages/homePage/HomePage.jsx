import React from "react";
import FooterSection from "../../components/footerSection/FooterSection";
import HeroSection from "./heroSection/HeroSection";
import LimitedTimeOffer from "../../components/offer/limitedTimeOffer/LimitedTimeOffer";
import DailyDeals from "./dailyDeals/DailyDeals";
import NewArrival from "./newArrival/NewArrival";
import ProductsOffers from "../../components/offer/productsOffer/ProductsOffer";
import FeaturedCategories from "./featuredCategories/FeaturedCategories";
import FeaturedProducts from "./FeaturedProducts/FeaturedProducts";
import PhoneTablets from "./PhoneTablets/PhoneTablets";
import DiscountOffer1 from "../../components/offer/discountOffer/DiscountOffer1";
import Accessories from "./accessories/Accessories";
import Campaign1 from "./Campaign1/Campaign1";
import Campaign2 from "./Campaign2/Campaign2";
import Subscribe from "./subscribe/Subscribe";
import LaptopDesktops from "./laptopDesktops/LaptopDesktops";
import PCComponents from "./PCComponents/PCComponents";
import Networking from "./networking/Networking";
import SequrityComponents from "./sequrityComponents/SequrityComponents";
import OfficeEquipments from "./OfficeEquipments/OfficeEquipments";
import DiscountOffer2 from "../../components/offer/discountOffer/DiscountOffer2";
import Brands from "./brands/Brands";
import BlogPost from "./blogPost/BlogPost";
import OtherLink from "./other-link/OtherLink";
import HorizontalCats from "../../components/delowar/HorizontalCats";
import FeatureProduct from "../../components/delowar/FeatureProduct";
import FeatureIntro from "../../components/delowar/FeatureIntro";
import BannerOne from "../../components/delowar/BannerOne";
import LatestProduct from "../../components/delowar/LatestProduct";
import TrendingProduct from "../../components/delowar/TrendingProduct";
import BannerTwo from "../../components/delowar/BannerTwo";
import UpcomingProduct from "../../components/delowar/UpcomingProduct";
import BannerThree from "../../components/delowar/BannerThree";
import FeatureTabProduct from "../../components/delowar/FeatureTabProduct";
import BannerFour from "../../components/delowar/BannerFour";
import OnlyTabProduct from "../../components/delowar/OnlyTabProduct";
import BannerFive from "../../components/delowar/BannerFive";
import LeadingBrand from "../../components/delowar/LeadingBrand";
import BannerSix from "../../components/delowar/BannerSix";
import LatestNews from "../../components/delowar/LatestNews";
import EmailNewsletter from "../../components/delowar/EmailNewsletter";
import WhyUs from "../../components/delowar/WhyUs";
import HeaderTop from "../../components/delowar/HeaderTop";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <FeatureIntro />
            <LimitedTimeOffer />
            <HorizontalCats />
            <FeatureProduct />
            <BannerOne />
            <LatestProduct />
            <TrendingProduct />
            <BannerTwo />
            <UpcomingProduct />
            <BannerThree />
            <FeatureTabProduct />
            <BannerFour />
            <OnlyTabProduct />
            <BannerFive />
            <LeadingBrand />
            <BannerSix />
            <LatestNews />
            <BlogPost />
            <EmailNewsletter />
            <WhyUs />
            {/* <DailyDeals /> */}
            {/* <DailyDeals />
            <NewArrival />
            <ProductsOffers />
            <FeaturedCategories />
            <FeaturedProducts />
            <ProductsOffers />
            <PhoneTablets />
            <DiscountOffer1 />
            <Accessories />
            <DiscountOffer1 />
            <LaptopDesktops />
            <DiscountOffer1 />
            <PCComponents />
            <ProductsOffers />
            <Networking />
            <ProductsOffers />
            <SequrityComponents />
            <ProductsOffers />
            <OfficeEquipments />
            <Campaign1 />
            <Campaign2 />
            <DiscountOffer2 />
            <Brands />
            <BlogPost />
            <OtherLink />
            <Subscribe /> */}
        </>
    );
}
