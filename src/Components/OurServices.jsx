import React from 'react';
import serviceIcon from '../assets/assets/service.png' 
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const OurServices = () => {

 

const animations = [
  "flip-up",
  "flip-down",
  "flip-left",
  "flip-right",
  "zoom-in"
];


 useEffect(() => {
  AOS.init({
    duration: 2000,   // animation speed
    once: true        // ekbar show hobe
  });
}, []);

    const Services={
      
    icon: serviceIcon,
    services: [
      {
        id: 1,
        title: "Express & Standard Delivery",
        description: "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off."
      },
      {
        id: 2,
        title: "Nationwide Delivery",
        description: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours."
      },
      {
        id: 3,
        title: "Fulfillment Solution",
        description: "We also offer customized service with inventory management support, online order processing, packaging, and after sales support."
      },
      {
        id: 4,
        title: "Cash on Home Delivery",
        description: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product."
      },
      {
        id: 5,
        title: "Corporate Service / Contract In Logistics",
        description: "Customized corporate services which includes warehouse and inventory management support."
      },
      {
        id: 6,
        title: "Parcel Return",
        description: "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants."
      }
    ]

    };
    return (
        <div className='text-center my-10 bg-green-900 p-10 rounded-2xl'>
            <h1 className='text-3xl font-bold text-white'>Our Services</h1>
            <p className='opacity-70 max-w-2/3 my-7 text-white mx-auto'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>

            <div className='grid grid-cols-3 gap-5 '>
                {
                     Services.services.map((data,index)=>(
                        <div key={data.id}
                        data-aos={animations[index % animations.length]}
                         className={`rounded-lg p-5 ${index==1||index==3?'bg-[#CAEB66]':'bg-pink-200'}`}>
                            <img src={serviceIcon} alt="" className='mx-auto my-3'/>
                            <h1 className='text-lg font-semibold my-3'>{data.title}</h1>
                            <p className='opacity-70'>{data.description}</p>
                        </div>

                     )) 
                }
            </div>
        </div>
        
    );
};

export default OurServices;