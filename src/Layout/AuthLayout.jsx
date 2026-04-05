import React from 'react';
import { Outlet } from 'react-router';
import Logo from '../Components/Logo';
import authImg from '../assets/assets/authImage.png'

const AuthLayout = () => {
    return (
        <div className='max-w-7xl mx-auto my-10'>
            <Logo></Logo>
            <div className='flex'>
                <div className='flex-1'>
                <Outlet></Outlet>

            </div>
            <div className='flex-1'>
                <img src={authImg} alt="" />

            </div>

            </div>
            
            
        </div>
        
    );
};

export default AuthLayout;