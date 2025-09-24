import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import PhotoPreview from '../components/PhotoPreview';
import Statistics from '../components/Statistics';
import SystemSettings from '../components/SystemSettings';
import RecentActivity from '../components/RecentActivity';
import ShareOptions from '../components/ShareOptions';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
  useEffect(() => {
    document.title = 'PhotoBooth Pro | Dashboard';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <motion.div 
        className="bg-gradient-to-r from-[#001F3F] to-[#007BFF] pt-24 pb-12 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div 
              className="mb-8 md:mb-0 md:mr-8 text-white max-w-lg"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Bienvenue sur PhotoBooth Pro
              </h1>
              <p className="text-blue-100 mb-6">
                Gérez votre système de photobooth en toute simplicité. Surveillez les performances, configurez les options et maximisez les revenus avec notre interface intuitive.
              </p>
              <div className="flex flex-wrap gap-3">
                <motion.button 
                  className="bg-white text-blue-900 font-medium px-6 py-3 rounded-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Mode plein écran
                </motion.button>
                <motion.button 
                  className="bg-transparent border border-white text-white font-medium px-6 py-3 rounded-lg"
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Configuration
                </motion.button>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative w-full md:w-2/5"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <img 
                src="https://images.pexels.com/photos/7319132/pexels-photo-7319132.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="PhotoBooth App Interface" 
                className="rounded-lg shadow-2xl w-full"
              />
              
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-white p-3 rounded-lg shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 15 }}
              >
                <div className="bg-green-500 text-white p-2 rounded-md flex items-center">
                  <span className="h-3 w-3 bg-white rounded-full mr-2 animate-pulse"></span>
                  Système actif
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      
      {/* Dashboard Content */}
      <div className="container mx-auto px-4 py-10 -mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-6">
            <PhotoPreview />
            <Statistics />
            <SystemSettings />
          </div>
          
          {/* Colonne latérale */}
          <div className="space-y-6">
            <RecentActivity />
            <ShareOptions />
            
            {/* Carte d'aide rapide */}
            <motion.div 
              className="bg-white rounded-xl shadow-xl overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="bg-gradient-to-r from-[#7B1FA2] to-[#9C27B0] text-white p-4">
                <h2 className="text-xl font-bold">Aide rapide</h2>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Besoin d'aide pour utiliser le système PhotoBooth Pro?
                </p>
                <ul className="space-y-3 mb-4">
                  {[
                    "Comment configurer le mode de paiement",
                    "Résoudre les problèmes de connexion caméra",
                    "Optimiser la qualité d'impression"
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-center text-blue-600 hover:text-blue-800 cursor-pointer"
                      whileHover={{ x: 5 }}
                    >
                      <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </motion.li>
                  ))}
                </ul>
                <motion.button
                  className="w-full bg-purple-600 text-white p-2 rounded-lg font-medium"
                  whileHover={{ scale: 1.03, backgroundColor: '#8e24aa' }}
                  whileTap={{ scale: 0.97 }}
                >
                  Voir tous les guides
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
