import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/ui/Hero';
import HowItWorks from '../components/ui/HowItWorks';
import MapView from '../components/map/MapView';
import BatteryDetails from '../components/battery/BatteryDetails';
import Pricing from '../components/ui/Pricing';
import Testimonials from '../components/ui/Testimonials';
import { IoCloudDownloadOutline, IoLogoApple, IoLogoGooglePlaystore } from 'react-icons/io5';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Map Section */}
        <section className="py-12 px-4">
          <div className="container mx-auto">
            <motion.div 
              className="text-center mb-10"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Trouvez une batterie près de vous</h2>
              <p className="text-gray-600 max-w-lg mx-auto">
                Plus de 500 stations disponibles partout en ville. Localisez la plus proche en quelques secondes.
              </p>
            </motion.div>
            
            <MapView />
          </div>
        </section>
        
        <HowItWorks />
        
        {/* Battery Details Section */}
        <section className="py-12 px-4 bg-white">
          <div className="container mx-auto">
            <motion.div 
              className="text-center mb-10"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Une batterie adaptée à vos besoins</h2>
              <p className="text-gray-600 max-w-lg mx-auto">
                Puissante, compatible avec tous les appareils et facile à utiliser.
              </p>
            </motion.div>
            
            <div className="max-w-4xl mx-auto">
              <BatteryDetails />
            </div>
          </div>
        </section>
        
        <Pricing />
        
        <Testimonials />
        
        {/* Download App Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Téléchargez notre application maintenant</h2>
                <p className="text-xl opacity-90 mb-8">
                  Accédez à toutes les fonctionnalités de PowerCharge directement depuis votre smartphone.
                </p>
              </motion.div>
              
              <motion.div 
                className="flex flex-col md:flex-row justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <motion.button 
                  className="bg-white text-blue-600 py-3 px-6 rounded-lg shadow-lg flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IoLogoApple className="text-2xl mr-2" />
                  <div className="text-left">
                    <span className="block text-xs">Télécharger sur</span>
                    <span className="block font-medium">App Store</span>
                  </div>
                </motion.button>
                
                <motion.button 
                  className="bg-white text-blue-600 py-3 px-6 rounded-lg shadow-lg flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IoLogoGooglePlaystore className="text-2xl mr-2" />
                  <div className="text-left">
                    <span className="block text-xs">Télécharger sur</span>
                    <span className="block font-medium">Google Play</span>
                  </div>
                </motion.button>
              </motion.div>
              
              <motion.div 
                className="flex items-center justify-center mt-12"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <div className="relative">
                  <IoCloudDownloadOutline className="text-white text-opacity-20 text-9xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  <p className="relative z-10 text-lg">Déjà +50 000 téléchargements</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
