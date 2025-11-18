import { useQuery } from "@tanstack/react-query";
import Carousel from "react-multi-carousel";
import SingleProduct from "../singleProductItemDesing/SingleProduct";

import FeatureBanner from './../../../public/images/delowar/featureBanner.png'
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar";
import { Link } from "react-router-dom";

import BannerImage1 from "./../../../public/images/delowar/bannerfive1.png"
import BannerImage2 from "./../../../public/images/delowar/bannerfive2.png"
import BannerImage3 from "./../../../public/images/delowar/bannerfive3.png"
import BannerImage4 from "./../../../public/images/delowar/bannerfive4.png"
import BannerImage5 from "./../../../public/images/delowar/bannerfive5.png"
import BannerImage6 from "./../../../public/images/delowar/bannerfive6.png"
import axo from "../../assets/axios/Axios";
import { API_URL, IMAGE_URL } from "../../assets/api/Api";



const DetailsButton = ({label, active, onClick, custom}) => {

    return (
        <div onClick={onClick} className="DetailsButton" style={{background:active ? 'red':'white', color:active ? 'white':'red', }} >
            {custom ? custom : label}
        </div>
    )
} 

export default DetailsButton