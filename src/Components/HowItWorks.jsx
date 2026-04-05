import React from 'react';
import bookingIcon from "../assets/assets/bookingIcon.png"
import 'swiper/css';
import 'swiper/css/scrollbar';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';



const HowItWorks = () => {
    const HowItWorks={
  icon: bookingIcon,
  howItWorks: [
    {
      id: 1,
      title: "Booking Pick & Drop",
      description: "From personal packages to business shipments — we deliver on time, every time."
    },
    {
      id: 2,
      title: "Cash On Delivery",
      description: "From personal packages to business shipments — we deliver on time, every time."
    },
    {
      id: 3,
      title: "Delivery Hub",
      description: "From personal packages to business shipments — we deliver on time, every time."
    },
    {
      id: 4,
      title: "Booking SME & Corporate",
      description: "From personal packages to business shipments — we deliver on time, every time."
    }
  ]
}
    return (
      
        <div>
            
            <h1 className='text-2xl text-center'>How It Works</h1>
             <Swiper
      // install Swiper modules
      modules={[Autoplay]}
      spaceBetween={50}
      slidesPerView={3}
      autoplay={{
        delay:1000,
        disableOnInteraction:false
      }}
      loop={true}
     
    
      
    >
       {
           HowItWorks.howItWorks.map(items=>(
              <SwiperSlide key={items.id} className='border border-b-lime-400 bg-amber-100 mx-auto p-4 rounded-lg hover:bg-blue-200 mb-10'>
                <img src={bookingIcon} alt="" />
                <h1 className='my-1 text-lg text-blue-500'>{items.title}</h1>
                <p>{items.description}</p>

              </SwiperSlide>
            ))
           }
    </Swiper>
            


          
        </div>
    );
};

export default HowItWorks;