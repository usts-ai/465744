import React from 'react';
import { motion } from 'framer-motion';
import { FaHistory, FaCamera, FaPrint, FaEnvelope, FaQrcode, FaEuroSign } from 'react-icons/fa';

interface Activity {
  id: string;
  type: 'photo' | 'print' | 'email' | 'qrcode' | 'payment';
  timestamp: string;
  details: string;
}

const RecentActivity: React.FC = () => {
  // Données simulées d'activités récentes
  const activities: Activity[] = [
    { id: '1', type: 'photo', timestamp: 'Aujourd\'hui, 14:32', details: 'Photo prise - Mode gratuit' },
    { id: '2', type: 'print', timestamp: 'Aujourd\'hui, 14:30', details: 'Impression 10x15cm' },
    { id: '3', type: 'payment', timestamp: 'Aujourd\'hui, 14:29', details: 'Paiement reçu - 3,50€' },
    { id: '4', type: 'email', timestamp: 'Aujourd\'hui, 13:45', details: 'Photo envoyée à marie@exemple.fr' },
    { id: '5', type: 'qrcode', timestamp: 'Aujourd\'hui, 13:42', details: 'QR code généré pour téléchargement' },
    { id: '6', type: 'photo', timestamp: 'Aujourd\'hui, 13:40', details: 'Photo prise - Mode payant' },
    { id: '7', type: 'print', timestamp: 'Aujourd\'hui, 12:15', details: 'Impression 15x20cm' },
    { id: '8', type: 'payment', timestamp: 'Aujourd\'hui, 12:14', details: 'Paiement reçu - 5,00€' },
  ];

  // Fonction pour retourner l'icône appropriée selon le type d'activité
  const getActivityIcon = (type: string) => {
    switch(type) {
      case 'photo':
        return <FaCamera className="text-blue-500" />;
      case 'print':
        return <FaPrint className="text-purple-500" />;
      case 'email':
        return <FaEnvelope className="text-green-500" />;
      case 'qrcode':
        return <FaQrcode className="text-amber-500" />;
      case 'payment':
        return <FaEuroSign className="text-emerald-500" />;
      default:
        return <FaHistory className="text-gray-500" />;
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-xl overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
    >
      <div className="bg-gradient-to-r from-[#003366] to-[#007BFF] text-white p-4">
        <h2 className="text-xl font-bold flex items-center">
          <FaHistory className="mr-2" /> Activité récente
        </h2>
      </div>
      
      <div className="p-4">
        <div className="overflow-hidden">
          <ul className="divide-y divide-gray-100">
            {activities.map((activity, index) => (
              <motion.li 
                key={activity.id}
                className="py-3"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 + (index * 0.05) }}
                whileHover={{ backgroundColor: '#f9fafb', x: 3 }}
              >
                <div className="flex items-center">
                  <div className="mr-4 p-2 rounded-full bg-gray-100">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-medium text-gray-900">{activity.details}</p>
                    <p className="text-xs text-gray-500">{activity.timestamp}</p>
                  </div>
                  <motion.button 
                    className="text-blue-600 text-sm hover:text-blue-800"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Détails
                  </motion.button>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex justify-center">
          <motion.button
            className="text-blue-600 font-medium hover:text-blue-800 text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir toute l'activité →
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default RecentActivity;
