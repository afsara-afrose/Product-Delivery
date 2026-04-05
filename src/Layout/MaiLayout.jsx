import React from 'react';
import Navbar from '../Components/Shared/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Shared/Footer';

const MaiLayout = () => {
    return (
        <div className='flex flex-col min-h-screen'>
           <Navbar></Navbar>
           <div className='flex-1'>
            <Outlet></Outlet>
           </div>
           <Footer></Footer>
        </div>
    );
};

export default MaiLayout;