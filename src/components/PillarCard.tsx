import React from 'react';

interface PillarCardProps {
  pillar: {
    title: string;
    description: string;
    icon: React.ReactNode;
  };
}

const PillarCard: React.FC<PillarCardProps> = ({ pillar }) => {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
          {pillar.icon}
        </div>
        <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
      </div>
      <p className="mt-4 text-sm text-white/60">
        {pillar.description}
      </p>
    </div>
  );
};

export default PillarCard;
