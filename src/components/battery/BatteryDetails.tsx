import React from 'react';
import { motion } from 'framer-motion';
import { IoBatteryFullOutline, IoTimeOutline, IoFlashOutline, IoPhonePortraitOutline, IoLogoApple, IoLogoAndroid } from 'react-icons/io5';

interface BatteryDetailsProps {
  id?: string;
}

const BatteryDetails: React.FC<BatteryDetailsProps> = ({ id }) => {
  // Données mockées d'une batterie
  const batteryData = {
    type: "PowerCharge Pro",
    capacity: "10000 mAh",
    ports: ["USB-C", "Lightning", "Micro USB"],
    chargingTime: "2 heures",
    autonomy: "Jusqu'à 3 charges complètes",
    weight: "180g",
    compatibility: ["iPhone", "Samsung", "Huawei", "Xiaomi"]
  };

  const featureItems = [
    {
      icon: <IoFlashOutline className="text-2xl text-blue-500" />,
      title: "Charge rapide",
      description: "Recharge rapide de vos appareils en un temps record"
    },
    {
      icon: <IoPhonePortraitOutline className="text-2xl text-blue-500" />,
      title: "Multi-appareils",
      description: "Compatible avec tous types de smartphones et tablettes"
    },
    {
      icon: <IoTimeOutline className="text-2xl text-blue-500" />,
      title: "Longue durée",
      description: "Autonomie prolongée pour vos déplacements"
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <motion.div 
        className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] p-6 text-white text-center"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.3 }}
        >
          <IoBatteryFullOutline className="text-6xl mx-auto mb-3" />
        </motion.div>
        <h2 className="text-2xl font-bold">{batteryData.type}</h2>
        <p className="opacity-80 mt-1">{batteryData.capacity}</p>
      </motion.div>

      <div className="p-6">
        {/* Caractéristiques techniques */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Caractéristiques techniques</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Capacité</span>
              <span className="font-medium text-gray-900">{batteryData.capacity}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Ports</span>
              <span className="font-medium text-gray-900">{batteryData.ports.join(", ")}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Temps de charge</span>
              <span className="font-medium text-gray-900">{batteryData.chargingTime}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Autonomie</span>
              <span className="font-medium text-gray-900">{batteryData.autonomy}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Poids</span>
              <span className="font-medium text-gray-900">{batteryData.weight}</span>
            </div>
          </div>
        </motion.div>
        
        {/* Compatibilité */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Compatibilité</h3>
          
          <div className="flex flex-wrap gap-2">
            {batteryData.compatibility.map((device, index) => (
              <motion.div
                key={index}
                className="flex items-center bg-gray-100 rounded-full px-3 py-1"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + (index * 0.1) }}
              >
                {index % 2 === 0 ? 
                  <IoLogoApple className="text-gray-700 mr-1" /> : 
                  <IoLogoAndroid className="text-gray-700 mr-1" />
                }
                <span className="text-sm">{device}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Avantages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Avantages</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featureItems.map((feature, index) => (
              <motion.div 
                key={index}
                className="bg-gray-50 p-4 rounded-lg text-center"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + (index * 0.1) }}
              >
                <div className="flex justify-center mb-2">
                  {feature.icon}
                </div>
                <h4 className="font-medium text-gray-900 mb-1">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Call to action */}
        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <button className="bg-blue-500 text-white rounded-lg py-3 px-6 font-medium hover:bg-blue-600 transition-colors">
            Louer maintenant
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default BatteryDetails;
