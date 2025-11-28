import React from 'react';
import { MapPin, Calendar, Gift, RefreshCw, Heart, Target } from 'lucide-react';
import { Bounty, BountyType } from '../types';

interface BountyCardProps {
  bounty: Bounty;
  onView: (bounty: Bounty) => void;
}

const BountyCard: React.FC<BountyCardProps> = ({ bounty, onView }) => {
  const getRewardIcon = () => {
    switch (bounty.rewardType) {
      case BountyType.CASH: return <Gift className="w-4 h-4 mr-1 text-green-500" />;
      case BountyType.EXCHANGE: return <RefreshCw className="w-4 h-4 mr-1 text-blue-500" />;
      case BountyType.NONE: return <Heart className="w-4 h-4 mr-1 text-red-500" />;
    }
  };

  const getRewardLabel = () => {
    switch (bounty.rewardType) {
      case BountyType.CASH: return `赏金: ${bounty.rewardValue}`;
      case BountyType.EXCHANGE: return '照片交换';
      case BountyType.NONE: return '纯分享/感谢';
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden cursor-pointer border border-slate-100 flex flex-col h-full"
      onClick={() => onView(bounty)}
    >
      <div className="relative h-48 w-full bg-slate-100">
        <img 
          src={bounty.referenceImage} 
          alt="Reference" 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center">
          <Target className="w-3 h-3 mr-1" />
          寻找中
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center mb-3">
          <img 
            src={bounty.user.avatar} 
            alt={bounty.user.name} 
            className="w-8 h-8 rounded-full border border-gray-200 mr-2" 
          />
          <span className="text-sm font-medium text-gray-800">{bounty.user.name}</span>
        </div>

        <h3 className="text-gray-900 font-semibold text-lg leading-tight mb-2 line-clamp-1">
          {bounty.description}
        </h3>

        <div className="text-xs text-gray-500 space-y-1 mb-4 flex-grow">
          <div className="flex items-center">
            <MapPin className="w-3 h-3 mr-1" />
            {bounty.location}
          </div>
          <div className="flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            {bounty.date}
          </div>
        </div>

        <div className={`mt-auto inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold
          ${bounty.rewardType === BountyType.CASH ? 'bg-green-50 text-green-700' : ''}
          ${bounty.rewardType === BountyType.EXCHANGE ? 'bg-blue-50 text-blue-700' : ''}
          ${bounty.rewardType === BountyType.NONE ? 'bg-red-50 text-red-700' : ''}
        `}>
          {getRewardIcon()}
          {getRewardLabel()}
        </div>
      </div>
    </div>
  );
};

export default BountyCard;