// components/VersionSelector.tsx
import React from 'react';
import { MinecraftVersion } from '../types/minecraft';

interface VersionSelectorProps {
  versions: MinecraftVersion[];
  selectedVersion: string;
  onVersionChange: (versionId: string) => void;
}

const VersionSelector: React.FC<VersionSelectorProps> = ({
  versions,
  selectedVersion,
  onVersionChange,
}) => {
  const getVersionColor = (type: string) => {
    switch (type) {
      case 'release': return 'bg-green-500';
      case 'snapshot': return 'bg-yellow-500';
      case 'old_beta': return 'bg-blue-500';
      case 'old_alpha': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <h3 className="text-white text-lg font-semibold mb-3">选择游戏版本</h3>
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {versions.map((version) => (
          <div
            key={version.id}
            className={`flex items-center p-3 rounded cursor-pointer transition-colors ${
              selectedVersion === version.id
                ? 'bg-gray-700 border-l-4 border-green-500'
                : 'bg-gray-900 hover:bg-gray-700'
            }`}
            onClick={() => onVersionChange(version.id)}
          >
            <div className={`w-3 h-3 rounded-full ${getVersionColor(version.type)} mr-3`}></div>
            <div className="flex-1">
              <div className="text-white font-medium">{version.name}</div>
              <div className="text-gray-400 text-sm">
                {new Date(version.releaseTime).toLocaleDateString()}
              </div>
            </div>
            <span className="text-gray-500 text-sm capitalize">{version.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VersionSelector;