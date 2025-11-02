// components/ProgressBar.tsx
import React from 'react';

interface ProgressBarProps {
  progress: number;
  message: string;
  stage: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, message, stage }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-4">
      <div className="flex justify-between text-sm text-gray-300 mb-2">
        <span>{stage}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          className="bg-green-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-gray-400 text-sm mt-2">{message}</p>
    </div>
  );
};

export default ProgressBar;