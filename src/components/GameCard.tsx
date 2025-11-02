// components/GameCard.tsx
import React from 'react';
import { MinecraftProfile } from '../types/minecraft';

interface GameCardProps {
  profile: MinecraftProfile;
  isSelected: boolean;
  onSelect: (profileId: string) => void;
  onPlay: (profileId: string) => void;
}

const GameCard: React.FC<GameCardProps> = ({
  profile,
  isSelected,
  onSelect,
  onPlay,
}) => {
  return (
    <div
      className={`bg-gray-800 rounded-lg p-4 cursor-pointer transition-all ${
        isSelected ? 'ring-2 ring-green-500 bg-gray-750' : 'hover:bg-gray-750'
      }`}
      onClick={() => onSelect(profile.id)}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-white font-semibold text-lg">{profile.name}</h3>
          <p className="text-gray-400 text-sm">版本: {profile.version}</p>
        </div>
        <div className="text-gray-500 text-xs">
          最后游玩: {new Date(profile.lastPlayed).toLocaleDateString()}
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <span className="text-gray-400 text-sm truncate max-w-xs">
          {profile.gameDirectory}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPlay(profile.id);
          }}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
        >
          启动游戏
        </button>
      </div>
    </div>
  );
};

export default GameCard;