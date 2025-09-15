import React from 'react';
import { motion } from 'framer-motion';
import { IoMapOutline, IoPhonePortraitOutline, IoBatteryFullOutline, IoReturnDownBack } from 'react-icons/io5';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <IoMapOutline className="text-4xl text-white" />,
      title: "Localisez",
      description: "Trouvez la station la plus proche de vous via notre carte interactive."
    },
    {
      icon: <IoPhonePortraitOutline className="text-4xl text-white" />,
      title: "Déverrouillez",
      description: "Utilisez l'application pour déverrouiller une batterie disponible."
    },
    {
      icon: <IoBatteryFullOutline className="text-4xl text-white" />,
      title: "Rechargez",
      description: "Profitez d'une batterie externe puissante pour vos appareils."
    },
    {
      icon: <IoReturnDownBack className="text-4xl text-white" />,
      title: "Retournez",
      description: "Rapportez la batterie dans n'importe quelle station PowerCharge."
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  } as const;

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const } }
  } as const;

  return (
    <div className="py-12 px-4 bg-gray-50">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Comment ça marche</h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            PowerCharge vous permet de louer facilement des batteries externes pour recharger vos appareils en déplacement.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="relative"
              variants={item}
            >
              <div className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-xl p-6 text-center h-full">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-white text-opacity-80">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <motion.div 
                    className="w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
                    animate={{ x: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-10 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md">
            Télécharger l'application
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default HowItWorks;
