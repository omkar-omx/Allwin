import React, { useState, useEffect } from 'react';
import { 
  Trophy, Wallet, Users, Settings, Play, Shield, ArrowUpRight, 
  RefreshCw, CheckCircle2, AlertCircle, BarChart3, Gift, Headphones,
  Gamepad2, DollarSign, Layers, Flame, ChevronRight
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'games' | 'admin' | 'wallet' | 'api'>('dashboard');
  const [balance, setBalance] = useState(1000.00);
  const [betAmount, setBetAmount] = useState(10);
  const [selectedColor, setSelectedColor] = useState<'green' | 'violet' | 'red'>('green');
  const [timer, setTimer] = useState(60);
  const [gameHistory, setGameHistory] = useState([
    { issue: '2026121201', number: 7, color: 'green', sum: 15 },
    { issue: '2026121202', number: 2, color: 'red', sum: 8 },
    { issue: '2026121203', number: 5, color: 'violet', sum: 13 },
    { issue: '2026121204', number: 0, color: 'red', sum: 5 },
  ]);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          // Trigger new round
          const newNumber = Math.floor(Math.random() * 10);
          const newColor = newNumber === 0 || newNumber === 5 ? 'violet' : newNumber % 2 === 0 ? 'red' : 'green';
          setGameHistory(h => [
            { issue: '20261212' + Math.floor(10 + Math.random() * 90), number: newNumber, color: newColor, sum: Math.floor(Math.random() * 28) },
            ...h.slice(0, 9)
          ]);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handlePlaceBet = () => {
    if (balance < betAmount) {
      setNotification('Insufficient balance!');
      return;
    }
    setBalance(b => b - betAmount);
    setNotification(`Successfully placed ₹${betAmount} on ${selectedColor.toUpperCase()}! Good luck!`);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-amber-500 to-rose-600 p-2.5 rounded-xl shadow-lg shadow-rose-500/20">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-amber-400 to-rose-500 bg-clip-text text-transparent">
              99 CLUB
            </h1>
            <p className="text-xs text-slate-400">Gaming & Color Prediction Platform</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700/60 flex items-center space-x-2">
            <Wallet className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold">₹{balance.toFixed(2)}</span>
            <button 
              onClick={() => setBalance(b => b + 500)} 
              className="ml-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-2.5 py-1 rounded-lg transition"
            >
              + Deposit
            </button>
          </div>

          <a 
            href="/index.html" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-rose-600 hover:bg-rose-700 text-white font-medium px-4 py-2 rounded-xl text-sm flex items-center space-x-1.5 transition shadow-lg shadow-rose-600/30"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Launch Web App</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-slate-900/60 border-b border-slate-800 px-6 flex space-x-6 overflow-x-auto">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
          { id: 'games', label: 'Color Prediction (WinGo)', icon: Gamepad2 },
          { id: 'wallet', label: 'Wallet & Transactions', icon: Wallet },
          { id: 'admin', label: 'Admin Panel', icon: Shield },
          { id: 'api', label: 'API Backend Status', icon: Settings },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 py-3.5 border-b-2 font-medium text-sm transition whitespace-nowrap ${
                isActive 
                  ? 'border-rose-500 text-rose-400' 
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        {notification && (
          <div className="mb-6 bg-rose-500/10 border border-rose-500/30 text-rose-300 px-4 py-3 rounded-xl flex items-center space-x-3 animate-fade-in">
            <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
            <span className="text-sm font-medium">{notification}</span>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { title: 'Total Active Users', value: '14,892', change: '+12.4%', icon: Users, color: 'text-blue-400' },
                { title: 'Platform Balance', value: `₹${(balance * 125).toLocaleString()}`, change: '+8.1%', icon: DollarSign, color: 'text-emerald-400' },
                { title: 'Daily Bets Placed', value: '38,420', change: '+24.5%', icon: Flame, color: 'text-amber-400' },
                { title: 'VIP Reward Pool', value: '₹4,50,000', change: '+5.0%', icon: Gift, color: 'text-purple-400' },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.title}</span>
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                      <span className="text-2xl font-black">{stat.value}</span>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">{stat.change}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold flex items-center space-x-2">
                    <Flame className="w-5 h-5 text-rose-500" />
                    <span>Featured Games & Lotteries</span>
                  </h3>
                  <span className="text-xs text-rose-400 cursor-pointer font-medium hover:underline">View All (12)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'WinGo 1 Min', desc: 'Fast color prediction game', players: '4,210 online', tag: 'Hot' },
                    { name: 'WinGo 3 Min', desc: 'Standard color prediction', players: '2,840 online', tag: 'Popular' },
                    { name: 'K3 Lottery', desc: 'Dice sum & number betting', players: '1,950 online', tag: 'New' },
                    { name: '5D Lotter', desc: 'Five-digit number matrix', players: '1,200 online', tag: 'Classic' },
                  ].map((game, i) => (
                    <div key={i} className="bg-slate-800/50 border border-slate-700/60 p-4 rounded-xl hover:border-rose-500/50 transition cursor-pointer group flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold group-hover:text-rose-400 transition">{game.name}</h4>
                          <span className="text-[10px] font-bold bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded">{game.tag}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{game.desc}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-700/40">
                        <span className="text-xs text-emerald-400 font-medium">{game.players}</span>
                        <button 
                          onClick={() => setActiveTab('games')}
                          className="text-xs font-bold text-rose-400 group-hover:translate-x-1 transition flex items-center space-x-1"
                        >
                          <span>Play Now</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-amber-400" />
                    <span>Quick Management</span>
                  </h3>
                  <div className="space-y-3">
                    <button 
                      onClick={() => setActiveTab('admin')}
                      className="w-full text-left bg-slate-800 hover:bg-slate-750 border border-slate-700 p-3 rounded-xl flex items-center justify-between transition"
                    >
                      <span className="text-sm font-medium">Access Admin Dashboard</span>
                      <Shield className="w-4 h-4 text-amber-400" />
                    </button>
                    <button 
                      onClick={() => setActiveTab('wallet')}
                      className="w-full text-left bg-slate-800 hover:bg-slate-750 border border-slate-700 p-3 rounded-xl flex items-center justify-between transition"
                    >
                      <span className="text-sm font-medium">Deposit & Withdrawals</span>
                      <Wallet className="w-4 h-4 text-emerald-400" />
                    </button>
                    <button 
                      onClick={() => setActiveTab('api')}
                      className="w-full text-left bg-slate-800 hover:bg-slate-750 border border-slate-700 p-3 rounded-xl flex items-center justify-between transition"
                    >
                      <span className="text-sm font-medium">PHP Backend & API Status</span>
                      <Settings className="w-4 h-4 text-blue-400" />
                    </button>
                  </div>
                </div>

                <div className="mt-6 bg-gradient-to-br from-rose-900/20 to-amber-900/20 border border-rose-500/20 p-4 rounded-xl">
                  <h4 className="text-sm font-bold text-rose-300">Need Support?</h4>
                  <p className="text-xs text-slate-400 mt-1">Our 24/7 customer service team is ready to assist you with any questions.</p>
                  <button className="mt-3 bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs px-3 py-1.5 rounded-lg transition">
                    Live Chat Support
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'games' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
                <div>
                  <h3 className="font-bold text-lg">WinGo 1Min</h3>
                  <p className="text-xs text-slate-400">Guess Green, Violet, or Red to win up to 9x multiplier</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Time Remaining</div>
                  <div className="text-2xl font-black text-rose-500 font-mono">00:{timer < 10 ? `0${timer}` : timer}</div>
                </div>
              </div>

              {/* Betting Options */}
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <button 
                    onClick={() => setSelectedColor('green')}
                    className={`py-4 rounded-xl font-bold border transition ${selectedColor === 'green' ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/30' : 'bg-emerald-950/40 border-emerald-800 text-emerald-400 hover:bg-emerald-900/40'}`}
                  >
                    Green (1.98x)
                  </button>
                  <button 
                    onClick={() => setSelectedColor('violet')}
                    className={`py-4 rounded-xl font-bold border transition ${selectedColor === 'violet' ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-600/30' : 'bg-purple-950/40 border-purple-800 text-purple-400 hover:bg-purple-900/40'}`}
                  >
                    Violet (4.5x)
                  </button>
                  <button 
                    onClick={() => setSelectedColor('red')}
                    className={`py-4 rounded-xl font-bold border transition ${selectedColor === 'red' ? 'bg-rose-600 border-rose-400 text-white shadow-lg shadow-rose-600/30' : 'bg-rose-950/40 border-rose-800 text-rose-400 hover:bg-rose-900/40'}`}
                  >
                    Red (2x)
                  </button>
                </div>

                {/* Bet Amount Selector */}
                <div>
                  <label className="text-xs font-semibold text-slate-400">Select Bet Amount (₹)</label>
                  <div className="grid grid-cols-5 gap-2 mt-2">
                    {[10, 50, 100, 500, 1000].map(amt => (
                      <button
                        key={amt}
                        onClick={() => setBetAmount(amt)}
                        className={`py-2 rounded-lg text-sm font-bold border transition ${betAmount === amt ? 'bg-amber-500 border-amber-300 text-slate-950' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'}`}
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handlePlaceBet}
                  className="w-full bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-slate-950 font-black py-4 rounded-xl text-base transition shadow-lg shadow-rose-500/20"
                >
                  Place Bet (₹{betAmount} on {selectedColor.toUpperCase()})
                </button>
              </div>
            </div>

            {/* Game History */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="font-bold text-base mb-4 flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-amber-400" />
                <span>Recent Game Results</span>
              </h3>
              <div className="space-y-2.5">
                {gameHistory.map((item, idx) => (
                  <div key={idx} className="bg-slate-800/40 border border-slate-700/50 p-3 rounded-xl flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-400">{item.issue}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`w-3 h-3 rounded-full ${item.color === 'green' ? 'bg-emerald-500' : item.color === 'red' ? 'bg-rose-500' : 'bg-purple-500'}`}></span>
                      <span className="font-bold">Number: {item.number}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wallet' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-2xl mx-auto space-y-6">
            <h3 className="text-xl font-bold">Wallet & Recharge Center</h3>
            <div className="bg-gradient-to-r from-amber-500/10 to-rose-500/10 border border-amber-500/30 p-6 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Total Available Balance</p>
                <p className="text-3xl font-black text-amber-400 mt-1">₹{balance.toFixed(2)}</p>
              </div>
              <button 
                onClick={() => setBalance(b => b + 1000)}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-amber-500/20"
              >
                Instant Deposit
              </button>
            </div>

            <div className="border-t border-slate-800 pt-6 space-y-4">
              <h4 className="font-bold text-sm">Recent Transactions</h4>
              <div className="space-y-2">
                {[
                  { type: 'Deposit', amount: '+₹1,000.00', status: 'Success', date: '2026-12-12 14:00' },
                  { type: 'WinGo Bet', amount: '-₹50.00', status: 'Completed', date: '2026-12-12 13:45' },
                  { type: 'Withdrawal', amount: '-₹2,500.00', status: 'Processed', date: '2026-12-11 18:20' },
                ].map((tx, i) => (
                  <div key={i} className="bg-slate-800/40 border border-slate-700/50 p-3.5 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold">{tx.type}</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">{tx.date}</p>
                    </div>
                    <div className="text-right">
                      <span className={`font-bold ${tx.amount.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>{tx.amount}</span>
                      <p className="text-[10px] text-emerald-400 mt-0.5">{tx.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">Admin Panel & Management</h3>
                <p className="text-xs text-slate-400">Control user accounts, game results, and financial transactions.</p>
              </div>
              <a 
                href="/admin/" 
                target="_blank"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition"
              >
                <span>Open Full Admin Panel</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: 'User Management', desc: 'View, ban, or adjust user balances', count: '14,892 users' },
                { title: 'Game Control', desc: 'Configure odds and issue timers', count: '4 games active' },
                { title: 'Financial Audit', desc: 'Approve deposits & withdrawals', count: '18 pending' },
              ].map((card, i) => (
                <div key={i} className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-xl space-y-2">
                  <h4 className="font-bold">{card.title}</h4>
                  <p className="text-xs text-slate-400">{card.desc}</p>
                  <div className="pt-2 text-xs font-semibold text-amber-400">{card.count}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-2xl mx-auto space-y-6">
            <h3 className="text-xl font-bold">PHP Backend & API Status</h3>
            <p className="text-xs text-slate-400">
              The 99 Club repository includes PHP backend scripts (`/api2.php`, `/dkh/api/webapi/*`) and bundled assets. In this AI Studio environment, Express server (`server.ts`) handles API routes and static asset delivery.
            </p>
            <div className="space-y-3">
              {[
                { endpoint: '/api/webapi/Login', status: 'Active (Mocked)', latency: '12ms' },
                { endpoint: '/api/webapi/GetUserInfo', status: 'Active (Mocked)', latency: '8ms' },
                { endpoint: '/api/webapi/GetBalance', status: 'Active (Mocked)', latency: '5ms' },
                { endpoint: '/api/webapi/GetGameIssue', status: 'Active (Mocked)', latency: '10ms' },
                { endpoint: '/api/webapi/GameBetting', status: 'Active (Mocked)', latency: '15ms' },
              ].map((api, i) => (
                <div key={i} className="bg-slate-800/40 border border-slate-700/50 p-3.5 rounded-xl flex items-center justify-between text-xs">
                  <span className="font-mono text-amber-400">{api.endpoint}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-emerald-400 font-medium flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{api.status}</span>
                    </span>
                    <span className="text-slate-400 font-mono">{api.latency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-4 px-6 text-center text-xs text-slate-400">
        99 Club Gaming Platform • Built in Google AI Studio
      </footer>
    </div>
  );
}
