import React, { useState, useEffect, useRef } from 'react';

// --- 精美實心圖示元件 (Heroicons Solid) ---
const Settings = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
    <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 00-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 00-2.282.819l-.922 1.597a1.875 1.875 0 00.432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 000 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 00-.432 2.385l.922 1.597a1.875 1.875 0 002.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 002.28-.819l.923-1.597a1.875 1.875 0 00-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 000-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 00-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 00-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 00-1.85-1.567h-1.843zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" clipRule="evenodd" />
  </svg>
);

const X = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
    <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
  </svg>
);

const Lock = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
    <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
  </svg>
);

const Save = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
    <path d="M3.375 3C2.339 3 1.5 3.84 1.5 4.875v14.25C1.5 20.16 2.34 21 3.375 21h17.25c1.035 0 1.875-.84 1.875-1.875V8.104c0-.5-.2-.98-.556-1.334l-3.72-3.72a1.875 1.875 0 00-1.326-.55H3.375zM12 17.25a3 3 0 100-6 3 3 0 000 6zM15 5.25a.75.75 0 01.75.75v2.25a.75.75 0 01-.75.75h-6a.75.75 0 01-.75-.75V6a.75.75 0 01.75-.75h6z" />
  </svg>
);

const RefreshCw = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
    <path fillRule="evenodd" d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-3.183a.75.75 0 100 1.5h4.992a.75.75 0 00.75-.75V4.356a.75.75 0 00-1.5 0v3.18l-1.9-1.9A9 9 0 003.306 9.67a.75.75 0 101.45.388zm15.408 3.352a.75.75 0 00-.919.53 7.5 7.5 0 01-12.548 3.364l-1.902-1.903h3.183a.75.75 0 000-1.5H2.984a.75.75 0 00-.75.75v4.992a.75.75 0 001.5 0v-3.18l1.9 1.9a9 9 0 0014.536-2.583.75.75 0 00-.53-.92z" clipRule="evenodd" />
  </svg>
);

const GiftIcon = ({ className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M9.375 3a1.875 1.875 0 0 0 0 3.75h1.875v4.5H3.375A1.875 1.875 0 0 1 1.5 9.375v-.75c0-1.036.84-1.875 1.875-1.875h3.193A3.375 3.375 0 0 1 12 2.753a3.375 3.375 0 0 1 5.432 3.997h3.193c1.035 0 1.875.84 1.875 1.875v.75c0 1.036-.84 1.875-1.875 1.875H12.75v-4.5h1.875a1.875 1.875 0 1 0-1.125-3.35A1.875 1.875 0 0 0 12 5.25a1.875 1.875 0 0 0-2.625-2.25Z" />
    <path d="M12.75 12.75v7.5a1.5 1.5 0 0 0 1.5 1.5h4.875a1.5 1.5 0 0 0 1.5-1.5v-7.5m-7.875 0v7.5a1.5 1.5 0 0 1-1.5 1.5H4.875a1.5 1.5 0 0 1-1.5-1.5v-7.5" />
  </svg>
);

const RedEnvelopeApp = () => {
  // --- 狀態管理 ---
  const [view, setView] = useState('game'); // 'game', 'settings', 'password'
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [envelopes, setEnvelopes] = useState([]);
  
  // 設定檔
  const [config, setConfig] = useState({
    mainTitle: "新春好運抽紅包",
    subTitle: "大吉大利，好運馬上來",
    count: 12,
    prizes: "特吉：免寫作業一次\n大吉：精美文具一組\n中吉：巧克力一條\n小吉：好運糖果一顆\n平安：老師的祝福",
    password: "0000"
  });

  // 音效 Context Ref (避免重複建立導致錯誤)
  const audioCtxRef = useRef(null);

  // --- 邏輯函數 ---

  // 播放 MIDI 風格驚喜音效 (Web Audio API) - 修復版
  const playSurpriseSound = () => {
    try {
      // 確保只建立一個 AudioContext
      if (!audioCtxRef.current) {
         const AudioContext = window.AudioContext || window.webkitAudioContext;
         if (AudioContext) {
            audioCtxRef.current = new AudioContext();
         }
      }

      const ctx = audioCtxRef.current;
      if (!ctx) return;

      // 瀏覽器可能將 Context 暫停，需喚醒
      if (ctx.state === 'suspended') {
         ctx.resume();
      }
      
      const now = ctx.currentTime;
      // 定義音符頻率 (C Major Arpeggio: C5, E5, G5, C6) - 經典的「登登登登」
      const notes = [523.25, 659.25, 783.99, 1046.50];
      
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'triangle'; 
        osc.frequency.setValueAtTime(freq, now + index * 0.08);
        
        gain.gain.setValueAtTime(0.1, now + index * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.3);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + index * 0.08);
        osc.stop(now + index * 0.08 + 0.3);
      });
    } catch (e) {
      console.error("Audio play failed", e);
    }
  };

  // 炫彩粒子特效
  const triggerConfetti = () => {
    if (window.confetti) {
      window.confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#FF0000', '#FFFFFF']
      });
    }
  };

  // 初始化遊戲（重新洗牌）
  const initGame = (currentConfig) => {
    // 增加安全性檢查 (|| "")
    let prizeList = (currentConfig.prizes || "").split('\n').filter(line => line.trim() !== '');
    const count = currentConfig.count;
    
    let pool = [];

    // 邏輯修改：獎品不夠時補上「大吉大利」
    if (prizeList.length >= count) {
      // Fisher-Yates 洗牌
      pool = [...prizeList];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      pool = pool.slice(0, count);
    } else {
      pool = [...prizeList];
      const needed = count - prizeList.length;
      for (let i = 0; i < needed; i++) {
        pool.push("大吉大利");
      }
    }

    // 最後再徹底洗牌一次
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const newEnvelopes = pool.map((prize, index) => ({
      id: index,
      isOpen: false,
      prize: prize
    }));

    setEnvelopes(newEnvelopes);
  };

  // 開紅包
  const openEnvelope = (id) => {
    const target = envelopes.find(e => e.id === id);
    if (target.isOpen) return;

    // 播放音效
    playSurpriseSound();

    // 更新狀態
    setEnvelopes(prev => prev.map(env => 
      env.id === id ? { ...env, isOpen: true } : env
    ));

    // 觸發特效
    triggerConfetti();
  };

  // 驗證密碼
  const checkPassword = () => {
    if (passwordInput === config.password) {
      setView('settings');
      setPasswordInput('');
      setErrorMsg('');
    } else {
      setErrorMsg('密碼錯誤，請重新輸入');
    }
  };

  // 儲存設定
  const saveSettings = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newConfig = {
      mainTitle: formData.get('mainTitle'),
      subTitle: formData.get('subTitle'),
      count: Math.min(Math.max(parseInt(formData.get('count')), 1), 50), // 限制 1-50
      prizes: formData.get('prizes'),
      password: formData.get('password') || config.password
    };
    
    setConfig(newConfig);
    initGame(newConfig);
    setView('game');
  };

  // 初始化：載入 Confetti 與 Tailwind
  // (將 useEffect 移到底部，確保上方 initGame 已定義)
  useEffect(() => {
    // 1. 自動載入 Canvas Confetti 特效庫
    if (!window.confetti) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
      script.async = true;
      document.body.appendChild(script);
    }

    // 2. 自動載入 Tailwind CSS (解決複製到 CodeSandbox 時背景全白的問題)
    if (!document.querySelector('script[src*="tailwindcss"]')) {
      const script = document.createElement('script');
      script.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(script);
    }

    initGame(config);
  }, []);

  // --- UI 元件 ---

  return (
    // 加入預設背景色 style，確保在 Tailwind 載入前不會是一片白
    <div 
      style={{ backgroundColor: '#7f1d1d' }} 
      className="min-h-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-800 via-red-900 to-black text-white font-sans overflow-x-hidden selection:bg-yellow-500 selection:text-red-900"
    >
      
      {/* 背景裝飾紋路 */}
      <div className="fixed inset-0 opacity-10 pointer-events-none" 
           style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23fbbf24\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}>
      </div>

      {/* 頂部導航 */}
      <nav className="absolute top-4 right-4 z-50 flex gap-2">
        <button 
          onClick={() => setView('password')}
          className="p-2 bg-black/30 hover:bg-black/50 rounded-full transition-all text-yellow-400 border border-yellow-400/30"
          title="設定"
        >
          <Settings size={24} />
        </button>
      </nav>

      {/* 主畫面 */}
      {view === 'game' && (
        <div className="container mx-auto px-8 md:px-16 lg:px-24 py-12 flex flex-col items-center min-h-screen relative z-10">
          
          {/* 標題區 */}
          <header className="text-center mb-10 animate-fade-in-down">
            <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] mb-2 tracking-widest">
              {config.mainTitle}
            </h1>
            <p className="text-xl md:text-2xl text-red-200 font-light tracking-wide bg-red-950/50 inline-block px-6 py-2 rounded-full border border-red-800">
              {config.subTitle}
            </p>
          </header>

          {/* 紅包格線區 */}
          <div className="w-full max-w-5xl">
            <div className={`grid gap-4 md:gap-6 lg:gap-8 ${
              config.count <= 4 ? 'grid-cols-2 md:grid-cols-4' :
              config.count <= 8 ? 'grid-cols-2 md:grid-cols-4' :
              config.count <= 12 ? 'grid-cols-3 md:grid-cols-4 lg:grid-cols-6' :
              'grid-cols-3 md:grid-cols-5 lg:grid-cols-6'
            }`}>
              {envelopes.map((env) => (
                <div 
                  key={env.id}
                  onClick={() => openEnvelope(env.id)}
                  className="relative aspect-[3/4.5] group select-none overflow-hidden rounded-xl shadow-lg"
                >
                    {/* 底層：獎品內容 (原本藏在紅包下) */}
                    <div className="absolute inset-0 bg-white border-4 border-yellow-400 flex flex-col items-center justify-center p-4 text-center z-0">
                      <GiftIcon className="w-10 h-10 text-red-500 mb-2 animate-bounce drop-shadow-md" />
                      <h3 className="text-red-800 font-bold text-lg md:text-xl break-words w-full leading-tight">
                        {env.prize}
                      </h3>
                      <div className="absolute bottom-2 text-[10px] text-gray-400">恭喜獲獎</div>
                    </div>

                    {/* 上層：紅包袋 (點擊後向上滑動消失) */}
                    <div 
                      className={`absolute inset-0 bg-red-600 z-10 transition-all duration-700 ease-in-out cursor-pointer flex flex-col items-center shadow-2xl border-2 border-red-800 rounded-xl
                        ${env.isOpen ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 hover:brightness-110'}
                      `}
                    >
                      {/* 紅包袋封口 (圓弧形) */}
                      <div className="absolute top-0 left-0 w-full h-[35%] bg-red-700 rounded-b-[100%] shadow-lg border-b border-red-900/30 flex justify-center items-end pb-0 z-20">
                         {/* 金色封口貼紙 - 改大 (w-14 h-14) 且字型變大 (text-3xl) */}
                         <div className="w-14 h-14 bg-yellow-400 rounded-full border-4 border-yellow-200 shadow-md flex items-center justify-center translate-y-1/2">
                           <span className="text-red-800 font-serif font-bold text-3xl select-none">福</span>
                         </div>
                      </div>

                      {/* 紅包袋身體裝飾 - 移除原本的大福字，保留簡約線條 */}
                      <div className="flex-1 w-full flex flex-col items-center justify-center mt-12 space-y-2">
                        {/* 已移除裝飾性圓框 */}
                        
                        {/* LUCKY 字樣加大變明顯 - 字型變大 (text-xl)，顏色變亮且不透明 (text-yellow-400)，加粗 (font-bold) */}
                        <div className="flex gap-2 text-yellow-400 text-xl font-bold tracking-widest mt-2">
                           <span>✦</span>
                           <span>LUCKY</span>
                           <span>✦</span>
                        </div>
                      </div>
                      
                      {/* 底部裝飾線 */}
                      <div className="absolute bottom-4 w-3/4 h-[1px] bg-yellow-500/20"></div>
                    </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 密碼輸入 Modal */}
      {view === 'password' && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-gray-800 rounded-2xl p-8 max-w-sm w-full shadow-2xl animate-scale-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Lock className="text-red-600" />
                請輸入管理密碼
              </h2>
              <button onClick={() => setView('game')} className="text-gray-400 hover:text-gray-600">
                <X />
              </button>
            </div>
            <input 
              type="password" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-red-500 text-center text-2xl tracking-widest"
              placeholder="預設: 0000"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              autoFocus
            />
            {errorMsg && <p className="text-red-500 text-sm mb-4 text-center">{errorMsg}</p>}
            <button 
              onClick={checkPassword}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors mt-2"
            >
              確認進入
            </button>
          </div>
        </div>
      )}

      {/* 設定頁面 */}
      {view === 'settings' && (
        <div className="fixed inset-0 bg-gray-900 z-50 overflow-y-auto">
          <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="flex justify-between items-center mb-8 text-white">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <Settings className="text-yellow-400" />
                活動設定
              </h2>
              <button 
                onClick={() => setView('game')} 
                className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
              >
                取消並返回
              </button>
            </div>

            <form onSubmit={saveSettings} className="bg-white rounded-2xl p-6 md:p-8 shadow-xl space-y-6 text-gray-800">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700">主標題</label>
                  <input 
                    name="mainTitle" 
                    defaultValue={config.mainTitle} 
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700">次標題</label>
                  <input 
                    name="subTitle" 
                    defaultValue={config.subTitle} 
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700">紅包數量 (1-50)</label>
                  <input 
                    name="count" 
                    type="number" 
                    min="1" 
                    max="50" 
                    defaultValue={config.count} 
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700">更改密碼</label>
                  <input 
                    name="password" 
                    type="text" 
                    defaultValue={config.password} 
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none bg-gray-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">
                  獎品列表 (一行一個)
                  <span className="text-xs font-normal text-gray-500 ml-2">若獎項少於紅包數，不足的將自動補上「大吉大利」</span>
                </label>
                <textarea 
                  name="prizes" 
                  defaultValue={config.prizes} 
                  rows="6" 
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none font-mono text-sm leading-relaxed"
                  placeholder="例如：&#10;特獎：現金100元&#10;頭獎：飲料一杯"
                ></textarea>
              </div>

              <div className="pt-4 border-t flex items-center justify-between">
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <RefreshCw size={14} />
                  儲存後將重置所有紅包狀態
                </span>
                <button 
                  type="submit" 
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center gap-2"
                >
                  <Save size={20} />
                  儲存並開始
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* CSS 動畫補充 */}
      <style>{`
        .animate-scale-in { animation: scaleIn 0.2s ease-out forwards; }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default RedEnvelopeApp; // 或是直接把 Function 名稱改為 App