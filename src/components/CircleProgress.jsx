import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

export default function CircleProgress({ tasks }) {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const pct = total > 0 ? (completed / total) * 100 : 0;

  const radius = 100;
  const stroke = 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 pb-28">
      {/* Circle */}
      <div className="relative w-64 h-64">
        <svg viewBox="0 0 220 220" className="w-full h-full -rotate-90">
          {/* Background ring */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="#27272a"
            strokeWidth={stroke}
          />
          {/* Progress ring */}
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-4xl font-bold text-white"
            key={completed}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {pct.toFixed(1)}%
          </motion.span>
          <span className="text-sm text-zinc-500 mt-1">
            {completed} / {total}
          </span>
        </div>
      </div>

      {/* Label */}
      <div className="mt-8 flex items-center gap-2 text-zinc-400">
        <Target className="w-5 h-5 text-primary" />
        <span className="text-sm">
          {completed === total
            ? 'Všechny výzvy splněny!'
            : `Zbývá ${total - completed} výzev`}
        </span>
      </div>

      {/* Mini stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 w-full max-w-xs">
        <div className="bg-surface-light rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-green-400">{completed}</p>
          <p className="text-xs text-zinc-500 mt-1">Splněno</p>
        </div>
        <div className="bg-surface-light rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-primary-light">{total - completed}</p>
          <p className="text-xs text-zinc-500 mt-1">Zbývá</p>
        </div>
      </div>
    </div>
  );
}
