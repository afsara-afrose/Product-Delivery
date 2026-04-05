import React from 'react';
import trackingIcon from '../assets/assets/live-tracking.png';
import safeIcon from '../assets/assets/safe-delivery.png';
import supportIcon from '../assets/assets/safe-delivery.png';

const Facilities = () => {

  const features = [
    {                                                                                                                                                         
      id: 1,
      title: 'Live Parcel Tracking',
      description: 'Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment’s journey and get instant status updates for complete peace of mind.',
      icon: trackingIcon
    },
    {
      id: 2,
      title: '100% Safe Delivery',
      description: 'We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.',
      icon: safeIcon
    },
    {
      id: 3,
      title: '24/7 Call Center Support',
      description: 'Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.',
      icon: supportIcon
    }
  ];

  return (
    <div className="max-w-5xl mx-auto my-16 px-4">
      
      {
        features.map(item => (
          <div 
            key={item.id} 
            className="flex items-start gap-6 mb-10 border-b pb-6"
          >
            {/* Icon */}
            <img 
              src={item.icon} 
              alt="" 
              className="w-16 h-16 object-contain"
            />

            {/* Text */}
            <div>
              <h2 className="text-xl font-semibold mb-2">
                {item.title}
              </h2>
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          </div>
        ))
      }

    </div>
  );
};

export default Facilities;