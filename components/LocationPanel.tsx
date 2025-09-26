import React from 'react';
import { Location, LocationId } from '../types';
import { LOCATIONS } from '../constants';

interface LocationPanelProps {
  onSelectLocation: (location: Location) => void;
  onClose: () => void;
  currentLocationId: LocationId;
}

const LocationPanel: React.FC<LocationPanelProps> = ({ onSelectLocation, onClose, currentLocationId }) => {
  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30" onClick={onClose} aria-hidden="true"></div>
      <div 
        className="fixed top-0 right-0 h-full w-full max-w-sm bg-gray-800/80 backdrop-blur-lg text-white shadow-2xl z-40 transform transition-transform animate-slide-in-right"
        role="dialog"
        aria-modal="true"
        aria-labelledby="location-panel-title"
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 id="location-panel-title" className="text-2xl font-bold">Choose Destination</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Close panel"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="space-y-3">
            {LOCATIONS.map(location => (
              <button
                key={location.id}
                onClick={() => onSelectLocation(location)}
                disabled={location.id === currentLocationId}
                className="w-full p-4 bg-white/10 rounded-lg text-left hover:bg-white/20 transition-colors disabled:bg-cyan-500/30 disabled:cursor-not-allowed"
              >
                <span className="font-bold text-lg">{location.name}</span>
                {location.id === currentLocationId && <span className="text-xs ml-2 text-cyan-300">(Current)</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default LocationPanel;
