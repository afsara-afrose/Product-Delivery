import React from 'react';
import Banner from '../../Components/banner';
import HowItWorks from '../../Components/HowItWorks';
import OurServices from '../../Components/OurServices';
import Brands from '../../Components/Brands';
import Facilities from '../../Components/Facilities';
import MerchantBox from '../../Components/MerchantBox';
import Reviews from '../../Components/Reviews';

const reviewPromise=fetch('/reviews.json')
.then(res=>res.json());


const Home = () => {
    return (
        <div>
          <Banner></Banner>
         <div className='max-w-11/12 mx-auto'>
          <HowItWorks></HowItWorks>
          <OurServices></OurServices>
          <Brands></Brands>
          <Facilities></Facilities>
          <MerchantBox></MerchantBox>
          <Reviews reviewPromise={reviewPromise}></Reviews>
         </div>
        </div>
    );
};

export default Home;