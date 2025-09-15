import React from 'react';
import { motion } from 'framer-motion';
import { IoChevronForward, IoLocationOutline, IoStarOutline } from 'react-icons/io5';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#007BFF] to-[#40E0D0] overflow-hidden">
      {/* Formes décoratives en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -right-10 -top-10 w-60 h-60 bg-white opacity-10 rounded-full"
          animate={{ scale: [1, 1.2, 1], rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute left-1/4 top-3/4 w-40 h-40 bg-white opacity-10 rounded-full"
          animate={{ scale: [1.2, 1, 1.2], rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute left-3/4 bottom-1/4 w-20 h-20 bg-white opacity-10 rounded-full"
          animate={{ scale: [1, 1.5, 1], x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          {/* Texte et CTA */}
          <motion.div 
            className="md:w-1/2 text-white z-10 mb-10 md:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Ne manquez plus jamais de batterie en déplacement
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8 max-w-lg">
              Louez une batterie externe en quelques clics avec PowerCharge. Recharge rapide, multi-appareils et disponible partout en ville.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button 
                className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Télécharger l'app</span>
                <IoChevronForward className="ml-2" />
              </motion.button>
              
              <motion.button 
                className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full flex items-center justify-center hover:bg-white hover:bg-opacity-10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <IoLocationOutline className="mr-2 text-lg" />
                <span>Trouver une station</span>
              </motion.button>
            </div>
            
            <div className="flex items-center mt-8">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <motion.img 
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i + 20}.jpg`}
                    alt={`Utilisateur ${i}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + (i * 0.1) }}
                  />
                ))}
              </div>
              <div className="ml-3">
                <div className="flex items-center">
                  <IoStarOutline className="text-yellow-300 mr-1" />
                  <span className="font-bold">4.8/5</span>
                </div>
                <span className="text-sm opacity-80">+2000 utilisateurs satisfaits</span>
              </div>
            </div>
          </motion.div>
          
          {/* Image du téléphone/app */}
          <motion.div 
            className="md:w-1/2 z-10 relative"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Image principale du téléphone */}
              <motion.img
                src="https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="PowerCharge App"
                className="rounded-3xl shadow-2xl mx-auto max-w-xs md:max-w-sm z-20 relative"
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              
              {/* Décorations/badges sur l'image */}
              <motion.div 
                className="absolute -left-10 top-1/4 bg-white rounded-2xl p-4 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <IoLocationOutline className="text-blue-600 text-lg" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Station la plus proche</p>
                    <p className="text-sm font-medium text-gray-800">120m - Gare du Nord</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -right-10 bottom-1/4 bg-white rounded-2xl p-4 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 }}
              >
                <div className="flex items-center">
                  <div className="bg-green-100 p-2 rounded-lg mr-3">
                    <IoStarOutline className="text-green-600 text-lg" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Batteries disponibles</p>
                    <p className="text-sm font-medium text-gray-800">8 stations à proximité</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
