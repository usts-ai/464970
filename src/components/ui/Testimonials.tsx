import React from 'react';
import { motion } from 'framer-motion';
import { IoStarSharp } from 'react-icons/io5';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Marie Dupont",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      role: "Étudiante",
      stars: 5,
      text: "PowerCharge m'a sauvée plusieurs fois pendant mes journées de cours. L'application est super intuitive et les batteries sont toujours disponibles sur le campus !"
    },
    {
      name: "Thomas Bernard",
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      role: "Commercial",
      stars: 5,
      text: "En déplacement constant, cette solution est devenue indispensable. Le service client est réactif et l'abonnement Premium vaut vraiment le coup pour une utilisation quotidienne."
    },
    {
      name: "Sophie Martin",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      role: "Freelance",
      stars: 4,
      text: "J'adore pouvoir localiser rapidement une batterie quand je travaille dans différents cafés. Le système est fiable et les batteries sont toujours bien chargées."
    }
  ];

  const renderStars = (count: number) => {
    return Array(count).fill(0).map((_, i) => (
      <IoStarSharp key={i} className="text-yellow-400" />
    ));
  };

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Ce que disent nos utilisateurs</h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Découvrez les expériences de ceux qui utilisent PowerCharge au quotidien.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="p-6">
                <div className="flex mb-4">
                  {renderStars(testimonial.stars)}
                </div>
                
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="inline-flex items-center bg-blue-50 rounded-full px-6 py-3 text-blue-700">
            <span className="font-bold text-2xl mr-2">4.8</span>
            <div className="flex mr-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <IoStarSharp key={i} className={`${i <= 4 ? 'text-yellow-400' : 'text-yellow-200'}`} />
              ))}
            </div>
            <span>sur plus de 2000 avis</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonials;
