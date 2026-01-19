import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Shield, Zap, TrendingUp, AlertTriangle, CheckCircle, Terminal as TerminalIcon } from 'lucide-react';

export default function UltimateDemo() {
  const [profit, setProfit] = useState(0.00);
  const [isRugged, setIsRugged] = useState(false);
  const [deployStep, setDeployStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  // 1. Profit Ticker Logic
  useEffect(() => {
    if (deployStep === 4 && !isRugged) {
      const interval = setInterval(() => {
        setProfit(p => +(p + (Math.random() * 0.08)).toFixed(2));
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [deployStep, isRugged]);

  // 2. Fake Console Logs
  const startDeploy = () => {
    const messages = [
      "> Initializing Solana Program...",
      "> Minting 1,000,000,000 $PUMP...",
      "> Bypassing metadata verification...",
      "> Injecting liquidity (0.01 SOL)...",
      "> TRADING LIVE ON MAINNET"
    ];
    messages.forEach((msg, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, msg]);
        setDeployStep(i);
      }, i * 800);
    });
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-cyan-500 overflow-x-hidden font-sans">
      {/* MAXED OUT BACKGROUND: Animated Grid & Glows */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 blur-[120px] animate-pulse" />
      </div>

      {/* HEADER */}
      <nav className="relative z-50 border-b border-white/5 backdrop-blur-xl bg-black/20 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex items-center gap-2">
            <Zap className="text-cyan-400 fill-cyan-400 h-6 w-6" />
            <span className="text-xl font-black tracking-tighter italic uppercase">Pump_Logic_Pro</span>
          </motion.div>
          <WalletMultiButton className="!bg-white !text-black !rounded-full !font-bold hover:!scale-105 transition-all" />
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6 pt-12">
        
        {/* PANEL 1: THE CONTROLLER (3 Cols) */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white/[0.03] border border-white/10 p-6 rounded-[2rem] backdrop-blur-sm">
            <h3 className="text-[10px] font-bold text-cyan-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Shield className="h-3 w-3" /> Token Architect
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 ml-1">COIN IDENTITY</label>
                <div className="bg-black/40 border border-white/5 p-3 rounded-xl font-mono text-sm">Turbo_Pepe_X</div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                  <p className="text-[10px] text-gray-500">LIQUIDITY</p>
                  <p className="text-green-400 font-bold">LOCKED</p>
                </div>
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                  <p className="text-[10px] text-gray-500">TAX</p>
                  <p className="text-green-400 font-bold">0% / 0%</p>
                </div>
              </div>

              {deployStep < 4 ? (
                <button 
                  onClick={startDeploy}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:brightness-125 transition-all shadow-lg shadow-cyan-500/20"
                >
                  Deploy Smart Contract
                </button>
              ) : (
                <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-2xl text-center">
                  <span className="text-green-500 text-xs font-bold animate-pulse uppercase">● Contract Active</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* FAKE CONSOLE */}
          <div className="bg-black/60 border border-white/5 rounded-[1.5rem] p-4 font-mono text-[10px] h-40 overflow-hidden text-gray-500">
            <div className="flex items-center gap-2 mb-2 border-b border-white/5 pb-2">
              <TerminalIcon className="h-3 w-3" /> <span>Terminal Output</span>
            </div>
            {logs.map((log, i) => (
              <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} key={i} className={i === logs.length - 1 ? "text-cyan-400" : ""}>
                {log}
              </motion.div>
            ))}
          </div>
        </div>

        {/* PANEL 2: THE MONEY VIEW (6 Cols) */}
        <div className="col-span-12 lg:col-span-6">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
               <TrendingUp className="text-green-500/20 h-32 w-32 -rotate-12" />
            </div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">Portfolio Value</p>
                  <h2 className="text-6xl font-black mt-2 tracking-tight">
                    {isRugged ? "0.00" : profit} <span className="text-2xl text-gray-600 uppercase">Sol</span>
                  </h2>
                  <div className="flex items-center gap-2 mt-4">
                    <span className="px-2 py-1 bg-green-500/10 text-green-500 rounded text-[10px] font-bold">+ 4,240.5%</span>
                    <span className="text-gray-500 text-xs">Since Launch</span>
                  </div>
                </div>
              </div>

              {/* CHART WAVE */}
              <div className="h-48 flex items-end gap-1 mb-8">
                {[...Array(30)].map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ height: [40 + Math.random() * 50, 100 + Math.random() * 80, 40 + Math.random() * 50] }}
                    transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.1 }}
                    className="flex-1 bg-gradient-to-t from-cyan-500 to-transparent rounded-t-full opacity-40"
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setIsRugged(true)}
                  disabled={isRugged || deployStep < 4}
                  className={`group relative flex items-center justify-center gap-2 py-6 rounded-3xl font-black uppercase text-sm transition-all overflow-hidden ${isRugged ? 'bg-gray-900 text-gray-600' : 'bg-white text-black hover:scale-[1.02]'}`}
                >
                  {!isRugged && <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 opacity-0 group-hover:opacity-10 transition-opacity" />}
                  {isRugged ? "Liquidity Removed" : "Remove Liquidity (Rug)"}
                  {!isRugged && <AlertTriangle className="h-4 w-4 text-red-600" />}
                </button>
                <button className="py-6 rounded-3xl border border-white/10 font-bold text-gray-400 hover:bg-white/5 transition-all uppercase text-sm">
                  Add Marketing
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* PANEL 3: NETWORK ACTIVITY (3 Cols) */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-6">Mempool Monitor</h3>
            <div className="space-y-6">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-gradient-to-br from-gray-800 to-black rounded-full border border-white/5" />
                    <div>
                      <p className="text-[10px] font-mono">0x{Math.random().toString(16).slice(2, 6)}...{Math.random().toString(16).slice(2, 4)}</p>
                      <p className="text-[9px] text-green-500 font-bold uppercase">Bought $PUMP</p>
                    </div>
                  </div>
                  <p className="text-[10px] font-bold text-white">+{ (Math.random() * 5).toFixed(1) } SOL</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* RUG NOTIFICATION MODAL */}
      <AnimatePresence>
        {isRugged && (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-6"
          >
            <div className="bg-[#0f0f0f] border border-green-500/30 p-12 rounded-[3rem] text-center max-w-md shadow-[0_0_100px_rgba(34,197,94,0.1)]">
              <div className="h-20 w-20 bg-green-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-[0_0_30px_#22c55e]">
                <CheckCircle className="h-10 w-10 text-black" strokeWidth={3} />
              </div>
              <h2 className="text-4xl font-black italic mb-2 tracking-tighter uppercase">Success</h2>
              <p className="text-gray-400 mb-8 font-mono">1.24 SOL Securely Withdrawn to Main Wallet.</p>
              <button onClick={() => window.location.reload()} className="bg-white text-black px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest">
                Restart Session
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
