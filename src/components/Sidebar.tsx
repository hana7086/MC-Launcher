// components/Sidebar.tsx
import React from 'react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', name: '主页', icon: '🏠' },
    { id: 'profiles', name: '游戏配置', icon: '🎮' },
    { id: 'versions', name: '版本管理', icon: '📦' },
    { id: 'settings', name: '设置', icon: '⚙️' },
  ];

  return (
    <div className="w-64 bg-gray-900 h-full flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-white text-2xl font-bold">MC Launcher</h1>
        <p className="text-gray-400 text-sm">Minecraft 启动器</p>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <span className="text-lg mr-3">{tab.icon}</span>
                <span className="font-medium">{tab.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-700">
        <div className="bg-gray-800 rounded-lg p-3">
          <div className="text-white text-sm font-medium">系统状态</div>
          <div className="text-green-400 text-xs mt-1">✓ 运行正常</div>
          <div className="text-gray-400 text-xs mt-1">内存: 8GB / 16GB</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;