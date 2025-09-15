import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoMenuOutline, IoCloseOutline, IoLocationOutline, IoPersonOutline, IoBatteryFullOutline } from 'react-icons/io5';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, y: -20 },
    open: { opacity: 1, y: 0 }
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <IoBatteryFullOutline className="text-white text-3xl mr-2" />
            <h1 className="text-white text-xl font-bold">PowerCharge</h1>
          </motion.div>
          
          {/* Navigation pour Desktop */}
          <div className="hidden md:flex space-x-8">
            {['Accueil', 'Localiser', 'Tarifs', 'Comment ça marche', 'Contact'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-white hover:text-blue-100 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
          
          {/* Bouton Compte & Menu Mobile */}
          <div className="flex items-center space-x-4">
            <motion.button
              className="bg-white text-[#007BFF] rounded-full p-2 flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <IoPersonOutline className="mr-1" />
              <span className="hidden md:inline">Mon Compte</span>
            </motion.button>
            
            <motion.button
              className="md:hidden text-white text-2xl"
              onClick={toggleMenu}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <IoCloseOutline /> : <IoMenuOutline />}
            </motion.button>
          </div>
        </div>
        
        {/* Menu Mobile */}
        <motion.div
          className="md:hidden overflow-hidden"
          variants={menuVariants}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
        >
          <div className="py-4 space-y-3">
            {['Accueil', 'Localiser', 'Tarifs', 'Comment ça marche', 'Contact'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="block text-white hover:bg-blue-600 px-3 py-2 rounded-lg"
                variants={itemVariants}
                whileTap={{ scale: 0.98 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
