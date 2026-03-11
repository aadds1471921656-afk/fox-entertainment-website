/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Utensils, 
  Shirt, 
  Hand, 
  Home as HomeIcon, 
  Settings, 
  Volume2, 
  VolumeX,
  ChevronLeft,
  Star,
  Coffee,
  Cookie,
  Apple
} from 'lucide-react';

// --- Constants & Types ---
type Page = 'launch' | 'home' | 'feeding' | 'dressing' | 'poking';

interface UserData {
  feedCount: number;
  loveLevel: number;
  lastDress: string;
}

const STORAGE_KEY = 'fox_website_data';

// --- Components ---

const FoxAvatar = ({ emotion = 'normal', size = 'md', className = '' }: { emotion?: 'normal' | 'happy' | 'eating' | 'surprised' | 'sleepy', size?: 'sm' | 'md' | 'lg', className?: string }) => {
  const sizeClasses = {
    sm: 'w-24 h-24 text-4xl',
    md: 'w-48 h-48 text-7xl',
    lg: 'w-64 h-64 text-9xl'
  };

  const emotions = {
    normal: '🦊',
    happy: '🦊✨',
    eating: '😋',
    surprised: '😲',
    sleepy: '😴'
  };

  return (
    <motion.div 
      className={`relative flex items-center justify-center select-none ${sizeClasses[size]} ${className}`}
      animate={emotion === 'eating' ? { scale: [1, 1.1, 1] } : { y: [0, -10, 0] }}
      transition={{ 
        repeat: Infinity, 
        duration: emotion === 'eating' ? 0.3 : 2,
        ease: "easeInOut"
      }}
    >
      <span className="z-10">{emotions[emotion] || '🦊'}</span>
      <motion.div 
        className="absolute inset-0 bg-orange-200 rounded-full -z-0 opacity-30"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 3 }}
      />
    </motion.div>
  );
};

const LaunchPage = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-orange-50 flex flex-col items-center justify-center z-[100]">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 12 }}
      >
        <FoxAvatar size="lg" />
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-3xl font-cute text-orange-600 tracking-widest"
      >
        小狐狸乐园
      </motion.h1>
      <motion.div 
        className="mt-12 w-48 h-2 bg-orange-100 rounded-full overflow-hidden"
      >
        <motion.div 
          className="h-full bg-orange-400"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
};

const HomePage = ({ onNavigate, userData }: { onNavigate: (page: Page) => void, userData: UserData }) => {
  const games = [
    { id: 'feeding', name: '投喂小狐狸', icon: <Utensils />, desc: '给饥饿的小狐狸送去美味食物吧', color: 'bg-orange-100' },
    { id: 'dressing', name: '小狐狸换装', icon: <Shirt />, desc: '为小狐狸挑选最可爱的背景', color: 'bg-blue-100' },
    { id: 'poking', name: '戳戳小狐狸', icon: <Hand />, desc: '和小狐狸进行亲密互动', color: 'bg-pink-100' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <header className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center text-2xl">🦊</div>
          <h1 className="text-2xl font-cute text-fox-dark">小狐狸乐园</h1>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-orange-100">
          <Heart className="w-4 h-4 text-red-400 fill-current" />
          <span className="font-bold text-orange-600">{userData.loveLevel}</span>
        </div>
      </header>

      <div className="space-y-6">
        {games.map((game, idx) => (
          <motion.button
            key={game.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => onNavigate(game.id as Page)}
            className={`w-full flex items-center p-6 rounded-3xl ${game.color} hover:scale-[1.02] active:scale-95 transition-all text-left shadow-sm group`}
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-orange-500 shadow-sm mr-6 group-hover:rotate-12 transition-transform">
              {React.cloneElement(game.icon as React.ReactElement, { size: 32 })}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-fox-dark mb-1">{game.name}</h3>
              <p className="text-stone-500 text-sm">{game.desc}</p>
            </div>
            <ChevronLeft className="w-6 h-6 text-stone-400 rotate-180" />
          </motion.button>
        ))}
      </div>

      <footer className="mt-20 text-center">
        <p className="text-stone-400 text-sm">和小狐狸一起度过轻松时光～</p>
        <p className="text-stone-300 text-xs mt-2">V1.0 治愈系版本</p>
      </footer>
    </div>
  );
};

// --- Game Pages ---

const FeedingGame = ({ onBack, onUpdateData }: { onBack: () => void, onUpdateData: (data: Partial<UserData>) => void }) => {
  const [emotion, setEmotion] = useState<'normal' | 'eating' | 'happy'>('normal');
  const [showHeart, setShowHeart] = useState(false);

  const foods = [
    { icon: <Apple />, name: '苹果', love: 2 },
    { icon: <Cookie />, name: '饼干', love: 5 },
    { icon: <Coffee />, name: '咖啡', love: 1 },
  ];

  const handleFeed = (love: number) => {
    setEmotion('eating');
    setTimeout(() => {
      setEmotion('happy');
      setShowHeart(true);
      onUpdateData({ 
        feedCount: 1, // This will be handled as an increment in the parent
        loveLevel: love 
      });
      setTimeout(() => {
        setEmotion('normal');
        setShowHeart(false);
      }, 1500);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-orange-50">
      <button onClick={onBack} className="absolute top-8 left-8 p-3 bg-white rounded-full shadow-md"><HomeIcon /></button>
      
      <div className="relative mb-12">
        <FoxAvatar emotion={emotion} size="lg" />
        <AnimatePresence>
          {showHeart && (
            <motion.div 
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: -100 }}
              exit={{ opacity: 0 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 text-red-400"
            >
              <Heart size={48} fill="currentColor" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-cute text-center mb-8">想给小狐狸吃什么？</h2>
        <div className="grid grid-cols-3 gap-4">
          {foods.map(food => (
            <button
              key={food.name}
              onClick={() => handleFeed(food.love)}
              disabled={emotion !== 'normal'}
              className="flex flex-col items-center p-4 rounded-2xl bg-orange-50 hover:bg-orange-100 transition-colors disabled:opacity-50"
            >
              <div className="text-orange-500 mb-2">{food.icon}</div>
              <span className="text-sm font-bold">{food.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const DressingGame = ({ onBack, userData, onUpdateData }: { onBack: () => void, userData: UserData, onUpdateData: (data: Partial<UserData>) => void }) => {
  const backgrounds = [
    { id: 'bg-orange-50', name: '暖阳橙', color: '#FFF7ED' },
    { id: 'bg-blue-50', name: '清爽蓝', color: '#EFF6FF' },
    { id: 'bg-pink-50', name: '甜心粉', color: '#FDF2F8' },
    { id: 'bg-green-50', name: '森林绿', color: '#F0FDF4' },
    { id: 'bg-purple-50', name: '梦幻紫', color: '#FAF5FF' },
  ];

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-6 transition-colors duration-500 ${userData.lastDress || 'bg-orange-50'}`}>
      <button onClick={onBack} className="absolute top-8 left-8 p-3 bg-white rounded-full shadow-md"><HomeIcon /></button>
      
      <div className="mb-16">
        <FoxAvatar size="lg" />
      </div>

      <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-cute text-center mb-8">选择背景颜色</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {backgrounds.map(bg => (
            <button
              key={bg.id}
              onClick={() => onUpdateData({ lastDress: bg.id })}
              className={`w-16 h-16 rounded-2xl border-4 transition-all ${userData.lastDress === bg.id ? 'border-orange-400 scale-110' : 'border-transparent'}`}
              style={{ backgroundColor: bg.color }}
              title={bg.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const PokingGame = ({ onBack, onUpdateData }: { onBack: () => void, onUpdateData: (data: Partial<UserData>) => void }) => {
  const [emotion, setEmotion] = useState<'normal' | 'surprised' | 'happy'>('normal');
  const [message, setMessage] = useState('戳戳小狐狸试试看～');

  const handlePoke = (part: string) => {
    setEmotion('surprised');
    const messages: Record<string, string> = {
      head: '哎呀！摸摸头好舒服～',
      body: '哈哈，好痒呀！',
      tail: '尾巴是不能随便乱摸的哦！'
    };
    setMessage(messages[part] || '嘿嘿！');
    
    setTimeout(() => {
      setEmotion('happy');
      onUpdateData({ loveLevel: 1 });
      setTimeout(() => {
        setEmotion('normal');
      }, 1000);
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-pink-50">
      <button onClick={onBack} className="absolute top-8 left-8 p-3 bg-white rounded-full shadow-md"><HomeIcon /></button>
      
      <div className="relative mb-12">
        <motion.div 
          className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-2xl shadow-lg whitespace-nowrap"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          key={message}
        >
          <p className="font-bold text-fox-dark">{message}</p>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45" />
        </motion.div>
        
        <div className="relative">
          <FoxAvatar emotion={emotion} size="lg" />
          {/* Invisible Hit Areas */}
          <div onClick={() => handlePoke('head')} className="absolute top-10 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full cursor-pointer z-20" />
          <div onClick={() => handlePoke('body')} className="absolute bottom-10 left-1/2 -translate-x-1/2 w-40 h-24 rounded-full cursor-pointer z-20" />
        </div>
      </div>

      <p className="text-stone-400 text-sm animate-pulse">点击小狐狸的不同部位吧！</p>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('launch');
  const [userData, setUserData] = useState<UserData>({
    feedCount: 0,
    loveLevel: 0,
    lastDress: 'bg-orange-50'
  });

  // Load Data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setUserData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse user data", e);
      }
    }
  }, []);

  // Save Data
  const updateUserData = useCallback((newData: Partial<UserData>) => {
    setUserData(prev => {
      const updated = {
        ...prev,
        ...newData,
        feedCount: newData.feedCount ? prev.feedCount + newData.feedCount : prev.feedCount,
        loveLevel: newData.loveLevel ? prev.loveLevel + newData.loveLevel : prev.loveLevel,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <AnimatePresence mode="wait">
        {currentPage === 'launch' && (
          <LaunchPage key="launch" onComplete={() => setCurrentPage('home')} />
        )}

        {currentPage === 'home' && (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HomePage userData={userData} onNavigate={setCurrentPage} />
          </motion.div>
        )}

        {currentPage === 'feeding' && (
          <motion.div 
            key="feeding"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
          >
            <FeedingGame onBack={() => setCurrentPage('home')} onUpdateData={updateUserData} />
          </motion.div>
        )}

        {currentPage === 'dressing' && (
          <motion.div 
            key="dressing"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <DressingGame userData={userData} onBack={() => setCurrentPage('home')} onUpdateData={updateUserData} />
          </motion.div>
        )}

        {currentPage === 'poking' && (
          <motion.div 
            key="poking"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
          >
            <PokingGame onBack={() => setCurrentPage('home')} onUpdateData={updateUserData} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
