import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCamera, FaRedo, FaCheck, FaPrint } from 'react-icons/fa';

const PhotoPreview: React.FC = () => {
  const [captureMode, setCaptureMode] = useState<'ready' | 'countdown' | 'captured'>('ready');
  const [countdown, setCountdown] = useState(3);
  const [selectedFrame, setSelectedFrame] = useState(0);

  const frames = [
    'https://images.pexels.com/photos/3410699/pexels-photo-3410699.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/3408353/pexels-photo-3408353.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/1047940/pexels-photo-1047940.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  ];

  const handleCapture = () => {
    setCaptureMode('countdown');
    
    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          setCaptureMode('captured');
          return 3;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resetCapture = () => {
    setCaptureMode('ready');
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-xl overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="bg-gradient-to-r from-[#003366] to-[#007BFF] text-white p-4">
        <h2 className="text-xl font-bold flex items-center">
          <FaCamera className="mr-2" /> Prévisualisation
        </h2>
      </div>
      
      <div className="p-6">
        <div className="relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden mb-4">
          {captureMode === 'ready' && (
            <motion.div className="absolute inset-0 flex items-center justify-center"
              animate={{ opacity: 1 }}
              initial={{ opacity: 0 }}
            >
              <div className="text-center">
                <p className="text-lg text-gray-500">Prêt pour la photo</p>
                <p className="text-sm text-gray-400 mt-1">Cliquez sur le bouton pour capturer</p>
              </div>
              
              <motion.img 
                src="https://images.pexels.com/photos/4348793/pexels-photo-4348793.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Camera view"
                className="absolute inset-0 w-full h-full object-cover z-0"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              />
            </motion.div>
          )}
          
          {captureMode === 'countdown' && (
            <motion.div 
              className="absolute inset-0 flex items-center justify-center bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div 
                className="text-7xl font-bold text-white"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                key={countdown}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {countdown}
              </motion.div>
            </motion.div>
          )}
          
          {captureMode === 'captured' && (
            <motion.div 
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <img 
                src={frames[selectedFrame]} 
                alt="Captured photo" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="text-white font-medium">Photo capturée!</p>
              </div>
            </motion.div>
          )}
        </div>
        
        {captureMode === 'captured' && (
          <motion.div 
            className="mb-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="font-medium mb-2 text-gray-700">Sélectionnez un cadre</h3>
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {frames.map((frame, index) => (
                <motion.div
                  key={index}
                  className={`relative h-16 w-16 rounded overflow-hidden border-2 ${
                    selectedFrame === index ? 'border-blue-500' : 'border-transparent'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedFrame(index)}
                >
                  <img 
                    src={frame} 
                    alt={`Frame ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        
        <div className="flex justify-between">
          {captureMode === 'ready' ? (
            <motion.button
              className="bg-[#007BFF] text-white px-6 py-3 rounded-lg flex items-center font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCapture}
            >
              <FaCamera className="mr-2" /> Prendre une photo
            </motion.button>
          ) : (
            <div className="flex space-x-2">
              <motion.button
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetCapture}
              >
                <FaRedo className="mr-1" /> Reprendre
              </motion.button>
              
              <motion.button
                className="bg-[#007BFF] text-white px-6 py-2 rounded-lg flex items-center"
                whileHover={{ scale: 1.05, backgroundColor: '#0056b3' }}
                whileTap={{ scale: 0.95 }}
              >
                <FaCheck className="mr-2" /> Valider
              </motion.button>
              
              <motion.button
                className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center"
                whileHover={{ scale: 1.05, backgroundColor: '#00843d' }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPrint className="mr-1" /> Imprimer
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PhotoPreview;
