import React, { useContext, useRef } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { AllSliders } from "../../../context/SliderContext";
import { ReactIcons } from "../../../assets/lib/ReactIcons";
import { IMAGE_URL } from "../../../assets/api/Api";


export default function HeroMainSlider() {
    const sliders = useContext(AllSliders);
    if (!sliders) {
        return null;
    }
    return (
        <div className="block w-full min-h-full max-h-full h-full">
            <Swiper
                slidesPerView={1}
                spaceBetween={30}
                centeredSlides={true}
                loop={true}
                autoplay={{
                    delay: 6000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    dynamicBullets: true,
                    clickable: true,
                }}
                navigation={false}
                modules={[Autoplay, Navigation, Pagination]}
                className="block w-full min-h-full max-h-full h-full"
            >
                {sliders
                    .filter((slider) => slider.name === "HeroMainSlider")
                    .map((slider) => (
                        JSON.parse(slider.image).map((item, i) => (
                            <SwiperSlide key={`${slider.id}-${i}`}>
                                <Link
                                    className="flex flex-col flex-wrap w-full h-full overflow-hidden"
                                    to={"/"}
                                >
                                    <img
                                        className="w-full h-full rounded object-cover hover:scale-110 transition-all duration-1000"
                                        src={`${IMAGE_URL}${item}`}
                                        alt={item}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </Link>
                            </SwiperSlide>
                        ))
                    ))}
            </Swiper>
        </div>
    );
}
