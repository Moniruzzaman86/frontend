import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../assets/api/Api";
import 'swiper/css';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

export default function Section_Top_Wrap({ sliderItem }) {
    return (
        <div className="block relative w-full h-[180px] overflow-hidden">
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
                    clickable: true,
                }}
                navigation={false}
                modules={[Autoplay, Navigation]}
                className="block w-full"
            >
                {sliderItem
                    .map((slider) => (
                        JSON.parse(slider.image).map((item, i) => (
                            <SwiperSlide key={i}>
                                <Link to={"/"} className="block w-full h-full">
                                    <img className="w-full h-full rounded object-contain" src={`${IMAGE_URL}${item}`} alt="" loading="lazy" decoding="async" />
                                </Link>
                            </SwiperSlide>
                        ))
                    ))}
            </Swiper>
        </div>
    );
}
