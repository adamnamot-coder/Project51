import { Flame, Clock, TrendingUp, CalendarCheck } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-surface-light rounded-2xl p-4 flex flex-col items-center gap-2">
      <Icon className={`w-6 h-6 ${color}`} />
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs text-zinc-500">{label}</p>
    </div>
  );
}

export default function StatsView({ tasks }) {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const remaining = total - completed;

  // Calculate streak (consecutive completed from the start)
  let streak = 0;
  for (const task of tasks) {
    if (task.completed) streak++;
    else break;
  }

  // Weeks until end
  const lastTask = tasks[tasks.length - 1];
  const endDate = new Date(lastTask.endDate);
  const now = new Date();
  const weeksLeft = Math.max(0, Math.ceil((endDate - now) / (7 * 24 * 60 * 60 * 1000)));

  // Completion rate
  const rate = total > 0 ? ((completed / total) * 100).toFixed(1) : '0.0';

  // Progress bar segments
  const segments = tasks.map((t) => t.completed);

  return (
    <div className="flex flex-col gap-6 px-4 pb-28 pt-2">
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={Flame} label="Aktuální série" value={streak} color="text-orange-400" />
        <StatCard icon={Clock} label="Zbývá týdnů" value={weeksLeft} color="text-blue-400" />
        <StatCard icon={TrendingUp} label="Úspěšnost" value={`${rate}%`} color="text-green-400" />
        <StatCard icon={CalendarCheck} label="Splněno" value={`${completed}/${total}`} color="text-primary-light" />
      </div>

      {/* Visual progress */}
      <div className="bg-surface-light rounded-2xl p-4">
        <h3 className="text-sm font-medium text-zinc-300 mb-3">Přehled týdnů</h3>
        <div className="flex flex-wrap gap-1.5">
          {segments.map((done, i) => (
            <div
              key={i}
              className={`w-5 h-5 rounded-sm text-[9px] flex items-center justify-center font-medium
                ${done ? 'bg-primary text-white' : 'bg-surface-lighter text-zinc-600'}`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Remaining breakdown */}
      <div className="bg-surface-light rounded-2xl p-4">
        <h3 className="text-sm font-medium text-zinc-300 mb-3">Průběh</h3>
        <div className="w-full h-3 bg-surface-lighter rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary-dark rounded-full transition-all duration-700"
            style={{ width: `${rate}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-zinc-500">
          <span>{completed} splněno</span>
          <span>{remaining} zbývá</span>
        </div>
      </div>
    </div>
  );
}
