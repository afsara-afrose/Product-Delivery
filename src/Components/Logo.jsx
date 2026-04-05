import React from 'react';
import logo from "../assets/assets/logo.png"
import { Link } from 'react-router';
const Logo = () => {
    return (
        <div className='flex'>

            <img src={logo} alt="" />
            <Link to='/' className="btn btn-ghost text-xl mt-1 -ms-5.5">Zap Shift</Link>
        </div>
    );
};

export default Logo;