import React from 'react';
import Navbar from '../../Components/Shared/Navbar';
import { CiSearch } from 'react-icons/ci';

const Map = () => {
    return (
        <div className='max-w-11/12 mx-auto my-20'>
            <h1 className='text-3xl font-bold my-10'>We are available in 64 districts</h1>

           <div className="w-full max-w-md relative ">
              <input
    type="text"
    placeholder="Search here"
    className="input input-bordered w-full pr-12 rounded-xl "
  />
  <CiSearch className="text-black absolute right-2 top-1/2 -translate-y-1/2 " />

  <button className="absolute  right-1 translate-y-1/2  bg-[#CAEB66] p-2 rounded-2xl border-none text-black">
    Search
  </button>
</div>
 </div>
      );
};

export default Map;