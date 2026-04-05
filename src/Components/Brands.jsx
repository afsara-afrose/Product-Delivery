import React from 'react';
import {Autoplay } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';
import amazon_vector from '../assets/assets/brands/amazon_vector.png'
import amazon from '../assets/assets/brands/amazon.png'
import casio from '../assets/assets/brands/casio.png'
import moonstar from '../assets/assets/brands/moonstar.png'
import randstad from '../assets/assets/brands/randstad.png'
import star from '../assets/assets/brands/star.png'
import star_people from '../assets/assets/brands/start_people.png'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const Brands = () => {

    const brands=[amazon_vector, amazon,casio,moonstar,randstad,star,star_people]
    return (
        <div>
            <h1 className='text-center text-2xl font-bold opacity-70'>We've Helped Thousands of  Sales Team</h1>

             <Swiper
      // install Swiper modules
      modules={[Autoplay]}
      spaceBetween={30}
      slidesPerView={3}
      
      centeredSlides={true}
      grabCursor ={true}
      autoplay={{
        delay:1000,
        disableOnInteraction:false
      }}
      loop={true}
     
    >
     {
        brands.map((brand,index)=>(
            <SwiperSlide key={index}>
                <img src={brand} alt="" className='mx-auto h-6 object-contain my-10'/>
            </SwiperSlide>
        ))
     }
     
      
    </Swiper>

        </div>
    );
};

export default Brands;