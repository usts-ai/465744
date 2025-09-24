import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaShare, FaEnvelope, FaQrcode, FaCheck } from 'react-icons/fa';
import { QRCodeSVG } from 'qrcode.react';

const ShareOptions: React.FC = () => {
  const [activeTab, setActiveTab] = useState('qrcode');
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const mockPhotoUrl = 'https://photobooth-demo/share/abc123';

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Simulation d'envoi d'email
      setEmailSent(true);
      setShowSuccessMessage(true);
      
      // Réinitialiser après quelques secondes
      setTimeout(() => {
        setEmailSent(false);
        setEmail('');
        setShowSuccessMessage(false);
      }, 3000);
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-xl overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
    >
      <div className="bg-gradient-to-r from-[#003366] to-[#007BFF] text-white p-4">
        <h2 className="text-xl font-bold flex items-center">
          <FaShare className="mr-2" /> Partage de la photo
        </h2>
      </div>
      
      <div className="border-b">
        <nav className="flex">
          <button
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'qrcode' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('qrcode')}
          >
            <div className="flex items-center">
              <FaQrcode className="mr-2" /> QR Code
            </div>
          </button>
          <button
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'email' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('email')}
          >
            <div className="flex items-center">
              <FaEnvelope className="mr-2" /> Email
            </div>
          </button>
        </nav>
      </div>
      
      <div className="p-6">
        {activeTab === 'qrcode' && (
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-gray-700 mb-4">
              Scannez ce QR code avec votre téléphone pour télécharger votre photo instantanément
            </p>
            
            <motion.div 
              className="bg-white p-4 inline-block rounded-lg border border-gray-200"
              whileHover={{ 
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                y: -5 
              }}
            >
              <QRCodeSVG 
                value={mockPhotoUrl}
                size={200}
                level="H"
                includeMargin={true}
                fgColor="#007BFF"
              />
            </motion.div>
            
            <p className="text-gray-500 text-sm mt-4">
              Ce QR code est valide pendant 24 heures
            </p>
          </motion.div>
        )}
        
        {activeTab === 'email' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-gray-700 mb-4">
              Recevez votre photo par email en quelques instants
            </p>
            
            {showSuccessMessage ? (
              <motion.div 
                className="bg-green-100 border border-green-200 rounded-lg p-4 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-center text-green-600 mb-2">
                  <FaCheck className="mr-2" />
                  <span className="font-medium">Email envoyé avec succès!</span>
                </div>
                <p className="text-sm text-green-700">
                  Vérifiez votre boîte de réception dans quelques instants
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Entrez votre adresse email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                
                <motion.button
                  type="submit"
                  className={`w-full bg-blue-600 text-white py-2 px-4 rounded-md font-medium ${
                    emailSent ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'
                  }`}
                  whileHover={{ scale: emailSent ? 1 : 1.02 }}
                  whileTap={{ scale: emailSent ? 1 : 0.98 }}
                  disabled={emailSent}
                >
                  {emailSent ? 'Envoi en cours...' : 'Envoyer la photo'}
                </motion.button>
              </form>
            )}
            
            <div className="mt-4 text-center text-xs text-gray-500">
              Nous respectons votre vie privée et ne partagerons jamais votre email avec des tiers
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ShareOptions;
