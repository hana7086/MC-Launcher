// pages/Home.tsx
import React, { useState } from 'react';
import GameCard from '../components/GameCard';
import VersionSelector from '../components/VersionSelector';
import ProgressBar from '../components/ProgressBar';
import { MinecraftProfile, MinecraftVersion, LaunchProgress } from '../types/minecraft';

const Home: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<string>('1');
  const [selectedVersion, setSelectedVersion] = useState<string>('1.20.1');
  const [launchProgress, setLaunchProgress] = useState<LaunchProgress | null>(null);

  // 模拟数据
  const profiles: MinecraftProfile[] = [
    {
      id: '1',
      name: '生存世界',
      version: '1.20.1',
      lastPlayed: '2024-01-15T10:30:00Z',
      gameDirectory: '/home/user/.minecraft',
    },
    {
      id: '2',
      name: '创造模式',
      version: '1.19.2',
      lastPlayed: '2024-01-10T14:20:00Z',
      gameDirectory: '/home/user/.minecraft',
    },
  ];

  const versions: MinecraftVersion[] = [
    {
      id: '1.20.1',
      name: '1.20.1',
      type: 'release',
      releaseTime: '2023-06-07T00:00:00Z',
    },
    {
      id: '1.20.2',
      name: '1.20.2',
      type: 'release',
      releaseTime: '2023-09-21T00:00:00Z',
    },
    {
      id: '23w40a',
      name: '23w40a',
      type: 'snapshot',
      releaseTime: '2023-10-04T00:00:00Z',
    },
  ];

  const handlePlay = async (profileId: string) => {
    const profile = profiles.find(p => p.id === profileId);
    if (!profile) return;

    // 模拟启动过程
    setLaunchProgress({ stage: '准备启动...', progress: 0, message: '初始化启动器' });
    
    const stages = [
      { stage: '验证文件', progress: 20, message: '检查游戏文件完整性' },
      { stage: '下载资源', progress: 50, message: '下载缺失的资源文件' },
      { stage: '加载库文件', progress: 80, message: '加载必要的库文件' },
      { stage: '启动游戏', progress: 100, message: '启动 Minecraft' },
    ];

    for (const stage of stages) {
      setLaunchProgress(stage);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // 游戏启动后清除进度条
    setTimeout(() => setLaunchProgress(null), 2000);
  };

  return (
    <div className="flex-1 bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* 欢迎区域 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">欢迎回来！</h1>
          <p className="text-gray-400">选择配置并启动游戏</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：游戏配置 */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">游戏配置</h2>
              <div className="space-y-4">
                {profiles.map((profile) => (
                  <GameCard
                    key={profile.id}
                    profile={profile}
                    isSelected={selectedProfile === profile.id}
                    onSelect={setSelectedProfile}
                    onPlay={handlePlay}
                  />
                ))}
              </div>
            </div>

            {/* 启动进度显示 */}
            {launchProgress && (
              <ProgressBar
                progress={launchProgress.progress}
                message={launchProgress.message}
                stage={launchProgress.stage}
              />
            )}
          </div>

          {/* 右侧：版本选择和快速操作 */}
          <div className="space-y-6">
            <VersionSelector
              versions={versions}
              selectedVersion={selectedVersion}
              onVersionChange={setSelectedVersion}
            />

            {/* 快速操作 */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-white text-lg font-semibold mb-3">快速操作</h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors">
                  安装新版本
                </button>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded transition-colors">
                  管理模组
                </button>
                <button className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded transition-colors">
                  打开游戏目录
                </button>
              </div>
            </div>

            {/* 系统信息 */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-white text-lg font-semibold mb-3">系统信息</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-300">
                  <span>Java 版本</span>
                  <span>Java 17</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>分配内存</span>
                  <span>4GB</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>游戏分辨率</span>
                  <span>1920x1080</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;