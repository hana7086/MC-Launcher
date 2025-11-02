// App.tsx
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'profiles':
        return <div className="flex-1 bg-gray-900 p-6 text-white">游戏配置页面</div>;
      case 'versions':
        return <div className="flex-1 bg-gray-900 p-6 text-white">版本管理页面</div>;
      case 'settings':
        return <div className="flex-1 bg-gray-900 p-6 text-white">设置页面</div>;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      {renderContent()}
    </div>
  );
}

export default App;