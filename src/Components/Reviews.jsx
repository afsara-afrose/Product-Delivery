import React, { use } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow } from 'swiper/modules';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';


import ReviewCard from './ReviewCard';

const Reviews = ({ reviewPromise }) => {
  const reviews = use(reviewPromise);

  return (
    <Swiper
      effect={'coverflow'}
       modules={[Autoplay,EffectCoverflow]}
      grabCursor={true}
      centeredSlides={true}
      slidesPerView={'3'}
      coverflowEffect={{
        rotate: 30,
        stretch: 0,
        depth: 120,
        modifier: 1,
        slideShadows: false,
      }}
       autoplay={{
        delay:1000,
        disableOnInteraction:false
      }}
      loop={true}
     
    >
      {
        reviews.map(review => (
          <SwiperSlide key={review.id} className="flex justify-center">
            <ReviewCard review={review} />
          </SwiperSlide>
        ))
      }
    </Swiper>
  );
};

export default Reviews;