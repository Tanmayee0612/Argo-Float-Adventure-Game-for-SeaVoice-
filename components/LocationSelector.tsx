import React from 'react';
import { Location } from '../types';
import { LOCATIONS } from '../constants';
import Modal from './Modal';

interface LocationSelectorProps {
  onSelectLocation: (location: Location) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({ onSelectLocation }) => {
  return (
    <Modal title="Choose Your Next Destination">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-2">
        {LOCATIONS.map(location => (
          <button
            key={location.id}
            onClick={() => onSelectLocation(location)}
            className="p-4 bg-blue-500 text-white rounded-lg text-left hover:bg-blue-600 transition-colors shadow-md flex flex-col justify-center items-center text-center"
          >
            <span className="font-bold text-lg">{location.name}</span>
          </button>
        ))}
      </div>
      <p className="text-center text-sm text-gray-500 mt-4">Select an ocean to begin your exploration!</p>
    </Modal>
  );
};

export default LocationSelector;