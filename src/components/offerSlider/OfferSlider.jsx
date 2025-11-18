import React from "react";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../assets/api/Api";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { TbCurrencyTaka } from "react-icons/tb";
import { Autoplay, Navigation } from 'swiper/modules';

export default function OfferSlider({ sliders, title, priceText, price, buttonText, link }) {
    return (
        <div className="block w-full bg-[#DCEEFB] rounded">
            <Swiper
                slidesPerView={1}
                spaceBetween={30}
                centeredSlides={true}
                loop={true}
                // autoplay={{
                //     delay: 60000,
                //     disableOnInteraction: false,
                // }}
                pagination={{
                    clickable: true,
                }}
                navigation={false}
                modules={[Autoplay, Navigation]}
                className="block w-full !px-6"
            >
                {sliders
                    .map((slider) => (
                        JSON.parse(slider.image).map((item, i) => (
                            <SwiperSlide key={`${slider.id}-${i}`}>
                                <div className="flex flex-col flex-wrap w-full h-[250px] lg:h-[350px] relative overflow-hidden">
                                    <div className="flex flex-col flex-wrap justify-center gap-y-2.5 w-full h-full relative z-50">
                                        <h4 className="text-base lg:text-2xl font-bold max-w-[45%]">{title}</h4>
                                        <strong className="flex flex-row flex-wrap items-start gap-x-2.5">
                                            <span className="text-sm lg:text-base font-bold">{priceText}</span>
                                            <span className="flex flex-row flex-wrap items-center text-red-500">
                                                <TbCurrencyTaka className="text-xl lg:text-2xl" />
                                                {price}
                                            </span>
                                        </strong>
                                        <div className="mt-5">
                                            <Link className="text-white bg-black px-5 lg:px-10 py-3 rounded-full text-sm lg:text-base font-bold tracking-normal leading-normal" to={link}>{buttonText}</Link>
                                        </div>
                                    </div>
                                    <div className="bottom-0 right-0 w-[130px] lg:w-[250px] h-[100px] lg:h-[210px] absolute">
                                        <img className="w-full h-full object-fill" src={`${IMAGE_URL}${item}`} alt={item} loading="lazy" decoding="async" />
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))
                    ))}
            </Swiper>
        </div>
    );
}
