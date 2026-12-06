"use client"


import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay } from 'swiper/modules';
import { useRef } from 'react';
import Image from 'next/image';


export default function StartupsCarousel() {
    const swiperRef = useRef<SwiperType | null>(null);


    const images = [
        { image: "/about-images/image1.webp", rotation: -3 },
        { image: "/about-images/image2.webp", rotation: 4 },
        { image: "/about-images/image3.jpg", rotation: -1 },
        { image: "/about-images/image4.webp", rotation: -2 },
        { image: "/about-images/image5.webp", rotation: 6 },
    ];

    return (
        <Swiper
            onSwiper={(swiper: SwiperType) => {
                swiperRef.current = swiper;
            }}
            loop={true}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            modules={[Autoplay]}
            className="w-full h-full hero-swiper"
        >
            {images.map((img, i) => (
                <SwiperSlide key={i} >
                    <div
                        className="w-full h-full relative flex flex-col gap-8 items-center justify-center  " >
                        <Image
                            src={img.image}
                            alt={`${i}`}
                            fill
                            className='object-cover object-center'
                        />
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    )
}