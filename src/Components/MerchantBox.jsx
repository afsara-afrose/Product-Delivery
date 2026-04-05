import React from 'react';
import locationMarchant from '../assets/assets/location-merchant.png'
import merchantbg from '../assets/assets/be-a-merchant-bg.png'

const MerchantBox = () => {
    return (
        <div className='bg-emerald-950 rounded-3xl flex justify-between gap-5 p-20  my-10 bg-no-repeat '
        style={{backgroundImage:`url(${merchantbg})`}}>
            <div
            >
                
                <h1 className='text-3xl text-white font-bold max-w-2/3'>Merchant and Customer Satisfaction is Our First Priority</h1>
                <p className='text-white my-5 max-w-2/3 opacity-70'>We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.</p>
                <div className='flex gap-5'>
                    <button className='bg-[#CAEB66] rounded-3xl p-3'>Become a Merchant</button>
                    <button className='text-[#CAEB66] p-3 rounded-3xl border border-[#CAEB66] rounded-3xl'>Earn with Zap shift Courier</button>
                </div>

            </div>
            <div>
                <img src={locationMarchant} alt="" />

            </div>
        </div>
    );
};

export default MerchantBox;