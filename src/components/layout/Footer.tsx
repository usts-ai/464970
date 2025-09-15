import React from 'react';
import { motion } from 'framer-motion';
import { IoLogoTwitter, IoLogoFacebook, IoLogoInstagram, IoLogoLinkedin, IoMailOutline, IoCallOutline, IoLocationOutline } from 'react-icons/io5';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <IoLogoTwitter />, href: "#" },
    { icon: <IoLogoFacebook />, href: "#" },
    { icon: <IoLogoInstagram />, href: "#" },
    { icon: <IoLogoLinkedin />, href: "#" },
  ];

  const footerLinks = [
    {
      title: "Entreprise",
      links: ["À propos", "Carrières", "Partenaires", "Presse"]
    },
    {
      title: "Assistance",
      links: ["FAQ", "Comment ça marche", "Support technique", "Signaler un problème"]
    },
    {
      title: "Mentions légales",
      links: ["CGU", "Confidentialité", "Cookies", "RGPD"]
    }
  ];

  return (
    <footer className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo et Description */}
          <div className="mb-6">
            <motion.div 
              className="flex items-center mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold">PowerCharge</h2>
            </motion.div>
            <motion.p 
              className="text-sm opacity-80"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Solution innovante de batteries externes en libre-service pour recharger vos appareils en toute liberté.
            </motion.p>
            
            {/* Contact Info */}
            <div className="mt-4 space-y-2">
              <motion.div 
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                <IoMailOutline className="mr-2" />
                <span className="text-sm">contact@powercharge.fr</span>
              </motion.div>
              
              <motion.div 
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
              >
                <IoCallOutline className="mr-2" />
                <span className="text-sm">01 23 45 67 89</span>
              </motion.div>
              
              <motion.div 
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
              >
                <IoLocationOutline className="mr-2" />
                <span className="text-sm">75008 Paris, France</span>
              </motion.div>
            </div>
          </div>
          
          {/* Footer Links */}
          {footerLinks.map((section, i) => (
            <motion.div 
              key={i} 
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              viewport={{ once: true }}
            >
              <h3 className="font-semibold mb-4 text-lg">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, j) => (
                  <motion.li 
                    key={j}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <a href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        
        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-blue-400 mt-6 pt-6 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-sm opacity-80 mb-4 md:mb-0">© {new Date().getFullYear()} PowerCharge. Tous droits réservés.</p>
          
          {/* Social Links */}
          <div className="flex space-x-4">
            {socialLinks.map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 text-lg"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
