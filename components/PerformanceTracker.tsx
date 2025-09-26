import React from 'react';
import Modal from './Modal';

interface PerformanceTrackerProps {
  onClose: () => void;
  stats: {
    totalData: number;
    deepestDive: number;
    diveCount: number;
    badgesEarned: number;
    totalBadges: number;
  };
}

const StatItem = ({ icon, label, value }: { icon: string, label: string, value: string | number }) => (
  <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg shadow-sm">
    <div className="flex items-center space-x-4">
      <span className="text-3xl w-8 text-center">{icon}</span>
      <span className="font-bold text-gray-700">{label}</span>
    </div>
    <span className="text-xl font-bold text-blue-500">{value}</span>
  </div>
);

const PerformanceTracker: React.FC<PerformanceTrackerProps> = ({ onClose, stats }) => {
  return (
    <Modal title="Performance Tracker" onClose={onClose}>
      <div className="space-y-3 p-2">
        <StatItem icon="📈" label="Total Data Collected" value={Math.round(stats.totalData).toLocaleString()} />
        <StatItem icon="🌊" label="Deepest Dive" value={`${stats.deepestDive}m`} />
        <StatItem icon="⚓" label="Number of Dives" value={stats.diveCount} />
        <StatItem icon="🏆" label="Badges Earned" value={`${stats.badgesEarned} / ${stats.totalBadges}`} />
      </div>
    </Modal>
  );
};

export default PerformanceTracker;