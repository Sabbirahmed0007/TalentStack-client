import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import './styles.css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Slide from './Slide';


// Importing images

import bgImg1 from '../../../assets/Images/carousel1.jpg'
import bgImg2 from '../../../assets/Images/carousel2.jpg'
import bgImg3 from '../../../assets/Images/carousel3.jpg'

export default function Carousel() {
    return (
        <div className='container mx-auto px-6 py-10 rounded-lg'>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                loop={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >
                <SwiperSlide><Slide image={bgImg1} text={'Get your web development project done  in a minute'}></Slide></SwiperSlide>
                <SwiperSlide><Slide image={bgImg2} text={'Get your web development project done  in a minute'}></Slide></SwiperSlide>
                <SwiperSlide><Slide image={bgImg3} text={' Start your Digital Marketing campaigne up and running'}></Slide></SwiperSlide>
               
                
            </Swiper>
        </div>
    );
}
