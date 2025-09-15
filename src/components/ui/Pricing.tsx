import React from 'react';
import { motion } from 'framer-motion';
import { IoCheckmarkOutline, IoCloseOutline, IoFlashOutline, IoTimeOutline, IoBatteryFullOutline } from 'react-icons/io5';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Occasionnel",
      icon: <IoBatteryFullOutline className="text-3xl" />,
      price: "2€/heure",
      color: "from-blue-400 to-blue-500",
      features: [
        { text: "Sans engagement", available: true },
        { text: "Première heure gratuite", available: true },
        { text: "Tarif dégressif (max 10€/jour)", available: true },
        { text: "Accès premium aux stations", available: false },
        { text: "Support prioritaire", available: false },
      ],
      popular: false
    },
    {
      name: "Régulier",
      icon: <IoFlashOutline className="text-3xl" />,
      price: "9,90€/mois",
      color: "from-purple-500 to-blue-500",
      features: [
        { text: "Sans engagement", available: true },
        { text: "5 heures gratuites par mois", available: true },
        { text: "Tarif préférentiel (1€/heure)", available: true },
        { text: "Accès premium aux stations", available: true },
        { text: "Support prioritaire", available: false },
      ],
      popular: true
    },
    {
      name: "Premium",
      icon: <IoTimeOutline className="text-3xl" />,
      price: "19,90€/mois",
      color: "from-indigo-500 to-purple-500",
      features: [
        { text: "Sans engagement", available: true },
        { text: "Utilisation illimitée", available: true },
        { text: "Réservation de batteries", available: true },
        { text: "Accès premium aux stations", available: true },
        { text: "Support prioritaire", available: true },
      ],
      popular: false
    }
  ];

  return (
    <div className="bg-gray-50 py-12 px-4">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Nos Tarifs</h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Des formules adaptées à tous les besoins pour une recharge mobile sans contrainte.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              className={`rounded-xl overflow-hidden shadow-lg relative ${plan.popular ? 'transform md:-translate-y-4' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0">
                  <div className="bg-yellow-400 text-xs font-bold px-3 py-1 transform rotate-45 translate-x-7 -translate-y-1 shadow-sm">
                    POPULAIRE
                  </div>
                </div>
              )}
              
              <div className={`bg-gradient-to-r ${plan.color} text-white p-6 text-center`}>
                <div className="inline-block p-4 bg-white bg-opacity-20 rounded-full mb-4">
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                <p className="text-xl opacity-90 font-medium mb-0">{plan.price}</p>
              </div>
              
              <div className="bg-white p-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      {feature.available ? (
                        <IoCheckmarkOutline className="text-green-500 mr-2 text-xl flex-shrink-0" />
                      ) : (
                        <IoCloseOutline className="text-gray-400 mr-2 text-xl flex-shrink-0" />
                      )}
                      <span className={feature.available ? "" : "text-gray-400"}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6">
                  <button 
                    className={`w-full py-3 rounded-lg font-medium ${
                      plan.popular 
                        ? "bg-blue-500 text-white hover:bg-blue-600" 
                        : "border border-blue-500 text-blue-500 hover:bg-blue-50"
                    } transition-colors`}
                  >
                    {plan.popular ? "S'abonner" : "Choisir ce forfait"}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-10 text-gray-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p>Tous nos tarifs sont sans engagement. Frais de déplacement inclus.</p>
          <p>TVA applicable selon législation en vigueur.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Pricing;
