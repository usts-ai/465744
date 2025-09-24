import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCog, FaCheck, FaExclamationTriangle, FaPrint, FaCamera, FaFileInvoiceDollar, FaEnvelope } from 'react-icons/fa';

const SystemSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');

  // État du système
  const systemStatus = [
    { name: 'Appareil photo', status: 'connected', icon: <FaCamera />, message: 'Canon EOS 1300D connecté' },
    { name: 'Imprimante', status: 'connected', icon: <FaPrint />, message: 'DNP DS620 prête' },
    { name: 'Terminal de paiement', status: 'connected', icon: <FaFileInvoiceDollar />, message: 'TPE connecté' },
    { name: 'Service d\'e-mail', status: 'warning', icon: <FaEnvelope />, message: 'Service fonctionnel (quota faible)' },
  ];

  // Configuration disponibles
  const configurations = [
    { id: 'free-mode', name: 'Mode gratuit', description: 'Impression désactivée, partage par e-mail et QR code uniquement', active: true },
    { id: 'paid-mode', name: 'Mode payant', description: 'Impression activée avec paiement requis', active: true },
    { id: 'mixed-mode', name: 'Mode mixte', description: 'Une photo gratuite, impressions supplémentaires payantes', active: false },
  ];

  // Options d'impression
  const printingOptions = [
    { id: 'format-10x15', name: 'Format 10x15 cm', price: '3,50 €', active: true },
    { id: 'format-15x20', name: 'Format 15x20 cm', price: '5,00 €', active: true },
    { id: 'print-2copies', name: 'Double impression', price: '+50%', active: false },
    { id: 'print-filters', name: 'Filtres photos', price: '+1,00 €', active: true },
  ];

  const renderStatusIcon = (status: string) => {
    switch(status) {
      case 'connected':
        return <span className="h-4 w-4 rounded-full bg-green-500"></span>;
      case 'warning':
        return <span className="h-4 w-4 rounded-full bg-yellow-500"></span>;
      case 'error':
        return <span className="h-4 w-4 rounded-full bg-red-500"></span>;
      default:
        return <span className="h-4 w-4 rounded-full bg-gray-500"></span>;
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-xl overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
    >
      <div className="bg-gradient-to-r from-[#003366] to-[#007BFF] text-white p-4">
        <h2 className="text-xl font-bold flex items-center">
          <FaCog className="mr-2" /> Paramètres du système
        </h2>
      </div>
      
      <div className="border-b">
        <nav className="flex overflow-x-auto">
          {['general', 'modes', 'impression'].map((tab) => (
            <button
              key={tab}
              className={`px-4 py-3 whitespace-nowrap font-medium border-b-2 transition-colors ${
                activeTab === tab 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'general' && 'État du système'}
              {tab === 'modes' && 'Modes de fonctionnement'}
              {tab === 'impression' && 'Options d\'impression'}
            </button>
          ))}
        </nav>
      </div>
      
      <div className="p-6">
        {/* Onglet État du système */}
        {activeTab === 'general' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              {systemStatus.map((item, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center p-3 border rounded-lg"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ backgroundColor: '#f9fafb' }}
                >
                  <div className={`p-2 rounded-full mr-3 ${
                    item.status === 'connected' ? 'bg-green-100 text-green-600' :
                    item.status === 'warning' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {item.icon}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center">
                      <h3 className="font-medium">{item.name}</h3>
                      <div className="ml-2 flex items-center">
                        {renderStatusIcon(item.status)}
                        <span className="ml-1 text-xs text-gray-500">
                          {item.status === 'connected' ? 'Connecté' : 
                           item.status === 'warning' ? 'Attention' : 'Erreur'}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{item.message}</p>
                  </div>
                  <button className="text-blue-500 hover:text-blue-700">
                    Paramètres
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Onglet Modes de fonctionnement */}
        {activeTab === 'modes' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-gray-600 mb-4">Configurez les différents modes de fonctionnement pour votre photobooth.</p>
            
            <div className="space-y-4">
              {configurations.map((config, index) => (
                <motion.div 
                  key={index}
                  className={`p-4 border rounded-lg ${config.active ? 'border-blue-200 bg-blue-50' : 'border-gray-200'}`}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-4 h-4 rounded-full mr-3 ${config.active ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                      <h3 className="font-medium">{config.name}</h3>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={config.active}
                        readOnly
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 pl-7">{config.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Onglet Options d'impression */}
        {activeTab === 'impression' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-gray-600 mb-4">Gérez les options d'impression disponibles pour vos utilisateurs.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {printingOptions.map((option, index) => (
                <motion.div 
                  key={index}
                  className={`p-4 border rounded-lg ${option.active ? 'border-blue-200 bg-blue-50' : 'border-gray-200'}`}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ backgroundColor: option.active ? '#e6f0ff' : '#f9fafb' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center">
                        <h3 className="font-medium">{option.name}</h3>
                        {option.active && (
                          <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded">
                            Actif
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center text-sm">
                        <span className="font-medium text-gray-900">{option.price}</span>
                        <div className="ml-4">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={option.active}
                              readOnly
                            />
                            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default SystemSettings;
