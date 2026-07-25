import { List, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BottomNav({ activeTab, onTabChange, completedCount, total }) {
  const pct = total > 0 ? (completedCount / total) * 100 : 0;
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40">
      <div className="max-w-lg mx-auto relative">
        {/* Background bar */}
        <div className="bg-surface/90 backdrop-blur-xl border-t border-zinc-800/50 px-6 pb-[env(safe-area-inset-bottom)] pt-2">
          <div className="flex items-end justify-between">
            {/* Left tab */}
            <button
              onClick={() => onTabChange('list')}
              className={`flex flex-col items-center gap-1 py-2 px-4 transition-colors
                ${activeTab === 'list' ? 'text-primary' : 'text-zinc-500'}`}
            >
              <List className="w-6 h-6" />
              <span className="text-[10px] font-medium">Seznam</span>
            </button>

            {/* Center floating button */}
            <div className="relative -top-5">
              <button
                onClick={() => onTabChange('progress')}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-all
                  ${activeTab === 'progress' ? 'bg-primary scale-110' : 'bg-primary/80 hover:bg-primary'}`}
              >
                {/* Mini progress ring */}
                <svg viewBox="0 0 40 40" className="w-10 h-10">
                  <circle cx="20" cy="20" r={radius} fill="none" stroke="#ffffff20" strokeWidth="3" />
                  <motion.circle
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 0.8 }}
                    className="-rotate-90 origin-center"
                    style={{ transformOrigin: '50% 50%' }}
                  />
                  <text x="20" y="21" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="9" fontWeight="600">
                    {completedCount}
                  </text>
                </svg>
              </button>
            </div>

            {/* Right tab */}
            <button
              onClick={() => onTabChange('stats')}
              className={`flex flex-col items-center gap-1 py-2 px-4 transition-colors
                ${activeTab === 'stats' ? 'text-primary' : 'text-zinc-500'}`}
            >
              <BarChart3 className="w-6 h-6" />
              <span className="text-[10px] font-medium">Přehled</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
