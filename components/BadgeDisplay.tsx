import React, { useState } from 'react';
import { Badge, BadgeId } from '../types';

interface BadgeDisplayProps {
  badges: Badge[];
  earnedIds: Set<BadgeId>;
}

const BadgeDisplay: React.FC<BadgeDisplayProps> = ({ badges, earnedIds }) => {
  const [hoveredBadge, setHoveredBadge] = useState<Badge | null>(null);

  return (
    <div className="relative">
      <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-3 flex flex-wrap gap-2 max-w-xs shadow-lg">
        {badges.map((badge) => (
          <div
            key={badge.id}
            onMouseEnter={() => setHoveredBadge(badge)}
            onMouseLeave={() => setHoveredBadge(null)}
            className={`w-10 h-10 flex items-center justify-center text-2xl rounded-lg cursor-pointer transition-all
              ${earnedIds.has(badge.id) ? 'bg-yellow-400 scale-110' : 'bg-gray-700 opacity-40 filter grayscale'}`}
          >
            {badge.icon}
          </div>
        ))}
      </div>
      {hoveredBadge && (
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-64 bg-gray-800 text-white p-3 rounded-lg shadow-xl z-20">
          <h4 className="font-bold flex items-center gap-2">
            <span className="text-2xl">{hoveredBadge.icon}</span>
            {hoveredBadge.name}
            {!earnedIds.has(hoveredBadge.id) && <span className="text-xs font-normal text-red-400">(Locked)</span>}
          </h4>
          <p className="text-sm mt-1">{hoveredBadge.description}</p>
        </div>
      )}
    </div>
  );
};

export default BadgeDisplay;
