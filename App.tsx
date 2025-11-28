import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BountyCard from './components/BountyCard';
import CreateBounty from './components/CreateBounty';
import SubmissionModal from './components/SubmissionModal';
import { Bounty, BountyType, User } from './types';
import { Camera, Search } from 'lucide-react';

// --- Mock Data ---
const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Chen',
  avatar: 'https://picsum.photos/seed/alex/100/100',
  isCurrentUser: true
};

const INITIAL_BOUNTIES: Bounty[] = [
  {
    id: 'b1',
    userId: 'u2',
    user: { id: 'u2', name: 'Sarah Wu', avatar: 'https://picsum.photos/seed/sarah/100/100', isCurrentUser: false },
    referenceImage: 'https://picsum.photos/seed/ref1/400/400',
    location: '上海外滩',
    date: '2023-10-01',
    description: '国庆节晚上在外滩看灯光秀，穿白色连衣裙，大概在和平饭店对面。',
    rewardType: BountyType.CASH,
    rewardValue: '¥100',
    status: 'OPEN',
    createdAt: Date.now()
  },
  {
    id: 'b2',
    userId: 'u3',
    user: { id: 'u3', name: 'Mike Li', avatar: 'https://picsum.photos/seed/mike/100/100', isCurrentUser: false },
    referenceImage: 'https://picsum.photos/seed/ref2/400/400',
    location: '北京环球影城',
    date: '2023-11-15',
    description: '哈利波特园区，穿着格兰芬多长袍，正拿着黄油啤酒。',
    rewardType: BountyType.EXCHANGE,
    rewardValue: '互换游乐园照片',
    status: 'OPEN',
    createdAt: Date.now() - 86400000
  },
  {
    id: 'b3',
    userId: 'u4',
    user: { id: 'u4', name: 'Jenny Zhang', avatar: 'https://picsum.photos/seed/jenny/100/100', isCurrentUser: false },
    referenceImage: 'https://picsum.photos/seed/ref3/400/400',
    location: '成都大熊猫基地',
    date: '2023-09-20',
    description: '花花展区人很多，我戴着粉色渔夫帽，希望能找到清晰的侧脸。',
    rewardType: BountyType.NONE,
    status: 'OPEN',
    createdAt: Date.now() - 172800000
  }
];

const App: React.FC = () => {
  const [view, setView] = useState('home');
  const [bounties, setBounties] = useState<Bounty[]>(INITIAL_BOUNTIES);
  const [selectedBounty, setSelectedBounty] = useState<Bounty | null>(null);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // View Filtering
  const displayedBounties = view === 'profile' 
    ? bounties.filter(b => b.userId === MOCK_USER.id)
    : bounties;

  const handleCreateBounty = (newBounty: Bounty) => {
    setBounties([newBounty, ...bounties]);
    setView('home');
    triggerNotification("悬赏发布成功！");
  };

  const handleSubmitSuccess = () => {
    setSelectedBounty(null);
    triggerNotification("照片提交成功！等待对方确认。");
  };

  const triggerNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(null), 3000);
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0 md:pt-16">
      <Navbar currentView={view} setView={setView} />

      {/* Hero Section for Home View */}
      {view === 'home' && (
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 text-white py-12 px-6 mb-8 shadow-lg">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between">
            <div className="mb-8 md:mb-0 max-w-lg">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                寻找那个<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-300">
                  无意中拍到你的陌生人
                </span>
              </h1>
              <p className="text-indigo-200 text-lg mb-6">
                你是否也是别人风景里的一员？发布悬赏，利用 AI 匹配，找回丢失的记忆碎片。
              </p>
              <button 
                onClick={() => setView('create')}
                className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-50 transition transform hover:scale-105 active:scale-95 flex items-center"
              >
                <Camera className="mr-2" /> 开始寻人
              </button>
            </div>
            {/* Visual Abstract Decoration */}
            <div className="hidden md:grid grid-cols-2 gap-4 opacity-80">
               <div className="w-32 h-40 bg-pink-500 rounded-2xl rotate-3 transform translate-y-4" style={{backgroundImage: 'url(https://picsum.photos/seed/vibes1/200/300)', backgroundSize: 'cover'}}></div>
               <div className="w-32 h-40 bg-indigo-500 rounded-2xl -rotate-6" style={{backgroundImage: 'url(https://picsum.photos/seed/vibes2/200/300)', backgroundSize: 'cover'}}></div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {view === 'create' ? (
          <CreateBounty 
            currentUser={MOCK_USER} 
            onCreate={handleCreateBounty} 
            onCancel={() => setView('home')} 
          />
        ) : (
          <>
            {/* Filter/Header for List */}
            <div className="flex items-center justify-between mb-6 mt-8">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                {view === 'profile' ? '我的悬赏空间' : '最新悬赏广场'}
                {view === 'home' && <span className="ml-3 text-sm font-normal text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{bounties.length} 个正在寻找</span>}
              </h2>
              {view === 'home' && (
                  <div className="hidden md:flex bg-white border rounded-full px-4 py-2 text-sm text-gray-400 items-center shadow-sm w-64">
                    <Search className="w-4 h-4 mr-2" />
                    搜索地点或日期...
                  </div>
              )}
            </div>

            {/* Empty State */}
            {displayedBounties.length === 0 && (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                <p className="text-gray-500 text-lg">暂无相关记录</p>
                {view === 'profile' && (
                  <button onClick={() => setView('create')} className="mt-4 text-indigo-600 font-medium hover:underline">
                    去发布第一条悬赏
                  </button>
                )}
              </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {displayedBounties.map(bounty => (
                <BountyCard 
                  key={bounty.id} 
                  bounty={bounty} 
                  onView={(b) => setSelectedBounty(b)} 
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Modals */}
      {selectedBounty && (
        <SubmissionModal 
          bounty={selectedBounty} 
          onClose={() => setSelectedBounty(null)}
          onSubmitSuccess={handleSubmitSuccess}
        />
      )}

      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed top-20 right-4 md:right-10 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-xl z-[100] animate-bounce">
          {showNotification}
        </div>
      )}
    </div>
  );
};

export default App;