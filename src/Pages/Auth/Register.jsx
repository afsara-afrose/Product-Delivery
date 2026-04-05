import React from 'react';
import imageUplodeIcone from '../../assets/assets/image-upload-icon.png';

const Register = () => {
    return (
        <div className=''>
           <h1 className='font-bold text-2xl my-3'>Create an Account </h1>
           <p className='opacity-50 mb-5'>Register with ZapShift</p>
           <img src={imageUplodeIcone} alt=""  />

        </div>
    );
};

export default Register;