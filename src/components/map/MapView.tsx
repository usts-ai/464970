import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoLocationOutline, IoSearchOutline, IoBatteryFullOutline, IoCheckmarkCircle } from 'react-icons/io5';

interface Station {
  id: number;
  name: string;
  address: string;
  distance: string;
  availableBatteries: number;
  totalBatteries: number;
  coordinates: { lat: number; lng: number };
}

const MapView: React.FC = () => {
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const mockStations: Station[] = [
    {
      id: 1,
      name: "Station Gare du Nord",
      address: "18 Rue de Dunkerque, 75010 Paris",
      distance: "120m",
      availableBatteries: 5,
      totalBatteries: 8,
      coordinates: { lat: 48.8809, lng: 2.3553 }
    },
    {
      id: 2,
      name: "Station Centre Commercial",
      address: "14 Boulevard Haussmann, 75009 Paris",
      distance: "450m",
      availableBatteries: 2,
      totalBatteries: 6,
      coordinates: { lat: 48.8723, lng: 2.3390 }
    },
    {
      id: 3,
      name: "Station Place de la République",
      address: "Place de la République, 75003 Paris",
      distance: "1.2km",
      availableBatteries: 8,
      totalBatteries: 10,
      coordinates: { lat: 48.8674, lng: 2.3634 }
    }
  ];

  const handleStationClick = (station: Station) => {
    setSelectedStation(station);
    setIsDetailOpen(true);
  };

  const closeDetail = () => {
    setIsDetailOpen(false);
    setTimeout(() => setSelectedStation(null), 300);
  };

  return (
    <div className="relative w-full h-[500px] md:h-[600px] bg-gray-100 rounded-xl overflow-hidden shadow-md">
      {/* Map Placeholder - Normalement remplacé par un vrai composant de carte */}
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')] bg-cover bg-center">
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Search Bar */}
      <div className="absolute top-4 left-0 right-0 px-4">
        <motion.div 
          className="bg-white rounded-full shadow-lg flex items-center p-2 px-4 max-w-md mx-auto"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <IoSearchOutline className="text-gray-500 mr-2 text-xl" />
          <input 
            type="text" 
            placeholder="Rechercher une adresse..." 
            className="flex-1 outline-none text-gray-700"
          />
          <button className="bg-blue-500 text-white rounded-full p-2 hover:bg-blue-600 transition-colors">
            <IoLocationOutline />
          </button>
        </motion.div>
      </div>

      {/* Station Markers - Would be positioned based on real coordinates */}
      {mockStations.map((station, index) => (
        <motion.div
          key={station.id}
          className="absolute cursor-pointer"
          style={{ 
            left: `${10 + (station.id * 25)}%`, 
            top: `${20 + (station.id * 15)}%` 
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.2 }}
          onClick={() => handleStationClick(station)}
        >
          <div className="relative">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
              <IoBatteryFullOutline className="text-xl" />
            </div>
            <span className="absolute -bottom-2 -right-2 bg-white text-blue-500 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold border-2 border-blue-500">
              {station.availableBatteries}
            </span>
            <motion.div 
              className="absolute -inset-2 rounded-full border-4 border-blue-400 border-opacity-50"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </motion.div>
      ))}

      {/* Station List at the Bottom */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-lg p-5 pt-2"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
      >
        <div className="w-16 h-1 bg-gray-300 rounded-full mx-auto mb-3"></div>
        <h3 className="text-lg font-bold text-gray-800 mb-4">Stations à proximité</h3>
        
        <div className="space-y-3 max-h-[200px] overflow-y-auto">
          {mockStations.map((station) => (
            <motion.div 
              key={station.id}
              className="flex items-center bg-gray-50 p-3 rounded-lg cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleStationClick(station)}
            >
              <div className="bg-blue-100 p-2 rounded-full mr-3">
                <IoBatteryFullOutline className="text-blue-500 text-xl" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{station.name}</h4>
                <p className="text-sm text-gray-500">{station.address}</p>
              </div>
              <div className="text-right">
                <span className="text-blue-500 font-medium block">{station.distance}</span>
                <span className="text-sm text-gray-500">{station.availableBatteries}/{station.totalBatteries}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Station Detail Modal */}
      {selectedStation && (
        <motion.div 
          className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isDetailOpen ? 1 : 0 }}
          onClick={closeDetail}
        >
          <motion.div 
            className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: isDetailOpen ? 1 : 0.8, opacity: isDetailOpen ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-40 bg-blue-500">
              <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"></div>
              <button 
                onClick={closeDetail}
                className="absolute top-4 right-4 bg-white bg-opacity-20 rounded-full p-2"
              >
                <IoCloseOutline className="text-white text-xl" />
              </button>
              
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">{selectedStation.name}</h3>
                <p className="flex items-center text-sm">
                  <IoLocationOutline className="mr-1" />
                  {selectedStation.address}
                </p>
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between mb-6">
                <div>
                  <p className="text-sm text-gray-500">Distance</p>
                  <p className="font-medium text-gray-900">{selectedStation.distance}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Batteries disponibles</p>
                  <p className="font-medium text-gray-900">{selectedStation.availableBatteries}/{selectedStation.totalBatteries}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">État</p>
                  <p className="font-medium text-green-500 flex items-center">
                    <IoCheckmarkCircle className="mr-1" /> Ouvert
                  </p>
                </div>
              </div>
              
              <button className="bg-blue-500 text-white rounded-lg py-3 px-6 w-full font-medium hover:bg-blue-600 transition-colors mb-2">
                Réserver une batterie
              </button>
              
              <button className="border border-blue-500 text-blue-500 rounded-lg py-3 px-6 w-full font-medium hover:bg-blue-50 transition-colors">
                Itinéraire
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default MapView;

// Importation explicite pour l'icône utilisée dans le modal
import { IoCloseOutline } from 'react-icons/io5';
