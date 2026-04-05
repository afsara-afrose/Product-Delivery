import React from 'react';
import quoteIcon from '../assets/assets/reviewQuote.png'; 

const ReviewCard = ({ review }) => {
  const { userName, review: testimonial, role, image } = review;

  return (
    <div className="bg-pink-100 rounded-2xl p-6 w-[300px] shadow-sm my-10">

      {/* Quote Icon */}
      <div className="text-4xl text-gray-400 mb-3">
        <img src={quoteIcon} alt="" />
      </div>
 
      {/* Review Text */}
      <p className="text-gray-600 text-sm leading-relaxed">
        {testimonial}
      </p>

      {/* Divider */}
      <div className="border-t border-dashed border-gray-400 my-4"></div>

      {/* User Info */}
      <div className="flex items-center gap-3">
        <img
          src={image}
          alt=""
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold text-gray-800">{userName}</h3>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>

    </div>
  );
};

export default ReviewCard;