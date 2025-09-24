import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer: React.FC = () => {
  const socialIcons = [
    { icon: <FaFacebook />, href: '#' },
    { icon: <FaTwitter />, href: '#' },
    { icon: <FaInstagram />, href: '#' },
    { icon: <FaLinkedin />, href: '#' },
  ];

  const footerLinks = [
    { title: 'À propos', href: '#' },
    { title: 'Confidentialité', href: '#' },
    { title: 'Conditions d\'utilisation', href: '#' },
    { title: 'Contact', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-r from-[#001F3F] to-[#003366] text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Colonne 1 - À propos */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">PhotoBooth Pro</h3>
            <p className="text-gray-300 mb-4">
              Solution complète de photobooth pour vos événements professionnels et personnels.
              Offrez une expérience mémorable et interactive à vos invités.
            </p>
            <div className="flex space-x-4 mt-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="text-white hover:text-blue-400 text-xl"
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Colonne 2 - Liens */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col space-y-2"
          >
            <h3 className="text-xl font-bold mb-4">Liens utiles</h3>
            {footerLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                className="text-gray-300 hover:text-white"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {link.title}
              </motion.a>
            ))}
          </motion.div>

          {/* Colonne 3 - Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">Restez informé</h3>
            <p className="text-gray-300 mb-4">
              Inscrivez-vous à notre newsletter pour recevoir les dernières actualités et mises à jour.
            </p>
            <div className="flex mt-4">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="bg-white/10 text-white placeholder-gray-400 rounded-l px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <motion.button
                className="bg-[#40E0D0] text-[#003366] font-bold px-4 py-2 rounded-r"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                S'abonner
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-blue-800 mt-10 pt-6 text-center text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p>© {new Date().getFullYear()} PhotoBooth Pro. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
