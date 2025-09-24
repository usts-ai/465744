import React from 'react';
import { motion } from 'framer-motion';
import { FaChartLine, FaPrint, FaCamera, FaEnvelope, FaDownload } from 'react-icons/fa';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Enregistrement des composants nécessaires de ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Statistics: React.FC = () => {
  // Données pour le graphique d'utilisation
  const usageData = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [
      {
        label: 'Photos prises',
        data: [65, 78, 52, 91, 83, 125, 131],
        borderColor: 'rgba(0, 123, 255, 0.8)',
        backgroundColor: 'rgba(0, 123, 255, 0.2)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Photos imprimées',
        data: [48, 59, 37, 68, 73, 102, 113],
        borderColor: 'rgba(64, 224, 208, 0.8)',
        backgroundColor: 'rgba(64, 224, 208, 0.2)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  // Options pour le graphique d'utilisation
  const usageOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      }
    },
  };

  // Données pour le graphique de répartition
  const distributionData = {
    labels: ['Impressions', 'Emails', 'QR Codes'],
    datasets: [
      {
        data: [63, 25, 12],
        backgroundColor: [
          'rgba(0, 123, 255, 0.8)',
          'rgba(64, 224, 208, 0.8)',
          'rgba(255, 193, 7, 0.8)',
        ],
        borderColor: [
          'rgba(0, 123, 255, 1)',
          'rgba(64, 224, 208, 1)',
          'rgba(255, 193, 7, 1)',
        ],
        borderWidth: 1,
      }
    ]
  };

  // Données pour le graphique de revenus
  const revenueData = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [
      {
        label: 'Revenus (€)',
        data: [96, 118, 78, 137, 146, 204, 226],
        backgroundColor: 'rgba(76, 175, 80, 0.8)',
      }
    ]
  };

  // Options pour le graphique de revenus
  const revenueOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
  };

  // Statistiques résumées
  const statCards = [
    { title: "Photos prises", icon: <FaCamera />, value: "624", change: "+12%", color: "bg-blue-500" },
    { title: "Impressions", icon: <FaPrint />, value: "498", change: "+8%", color: "bg-green-500" },
    { title: "Emails", icon: <FaEnvelope />, value: "156", change: "+23%", color: "bg-purple-500" },
    { title: "Téléchargements", icon: <FaDownload />, value: "75", change: "+15%", color: "bg-amber-500" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-xl overflow-hidden mb-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    >
      <div className="bg-gradient-to-r from-[#003366] to-[#007BFF] text-white p-4">
        <h2 className="text-xl font-bold flex items-center">
          <FaChartLine className="mr-2" /> Statistiques d'utilisation
        </h2>
      </div>
      
      <div className="p-6">
        {/* Cartes de statistiques résumées */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {statCards.map((card, index) => (
            <motion.div
              key={index}
              className="bg-white p-4 rounded-lg shadow border border-gray-100"
              variants={item}
              whileHover={{ y: -5, boxShadow: '0 12px 20px -10px rgba(0,0,0,0.1)' }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm">{card.title}</p>
                  <h3 className="text-2xl font-bold mt-1">{card.value}</h3>
                </div>
                <div className={`${card.color} p-2 rounded-lg text-white`}>
                  {card.icon}
                </div>
              </div>
              <div className="mt-2 text-sm font-medium text-green-600">
                {card.change} <span className="text-gray-500">depuis le mois dernier</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Graphique d'utilisation */}
          <motion.div 
            className="bg-white p-4 rounded-lg shadow border border-gray-100"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-gray-700 font-semibold mb-4">Activité hebdomadaire</h3>
            <div className="h-64">
              <Line data={usageData} options={usageOptions} />
            </div>
          </motion.div>

          {/* Graphique de répartition */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              className="bg-white p-4 rounded-lg shadow border border-gray-100"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-gray-700 font-semibold mb-4">Répartition des partages</h3>
              <div className="h-48">
                <Doughnut 
                  data={distributionData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false
                  }} 
                />
              </div>
            </motion.div>

            {/* Graphique de revenus */}
            <motion.div 
              className="bg-white p-4 rounded-lg shadow border border-gray-100"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h3 className="text-gray-700 font-semibold mb-4">Revenus hebdomadaires</h3>
              <div className="h-48">
                <Bar data={revenueData} options={revenueOptions} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Statistics;
