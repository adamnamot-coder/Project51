import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';
import { getCurrentWeekIndex } from '../data';

function TaskCard({ task, onComplete, onOpen }) {
  const x = useMotionValue(0);
  const bg = useTransform(x, [-120, -60, 0], ['#16a34a', '#22c55e', 'transparent']);
  const checkOpacity = useTransform(x, [-100, -50], [1, 0]);
  const isDragging = useRef(false);

  function handleDragEnd(_, info) {
    if (info.offset.x < -80 && !task.completed) {
      onComplete(task.id);
    }
    animate(x, 0, { type: 'spring', stiffness: 300, damping: 30 });
    setTimeout(() => { isDragging.current = false; }, 50);
  }

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* Green background behind card */}
      <motion.div
        className="absolute inset-0 flex items-center justify-end pr-6 rounded-2xl"
        style={{ backgroundColor: bg }}
      >
        <motion.div style={{ opacity: checkOpacity }}>
          <Check className="w-7 h-7 text-white" />
        </motion.div>
      </motion.div>

      {/* Draggable card */}
      <motion.div
        drag={task.completed ? false : 'x'}
        dragConstraints={{ left: -140, right: 0 }}
        dragElastic={0.1}
        style={{ x }}
        onDragStart={() => { isDragging.current = true; }}
        onDragEnd={handleDragEnd}
        onClick={() => { if (!isDragging.current) onOpen(task); }}
        className={`relative bg-surface-light rounded-2xl p-4 cursor-pointer active:scale-[0.98] transition-transform
          ${task.completed ? 'opacity-50' : ''}`}
      >
        <p className="text-xs text-zinc-500 mb-1">{task.dateLabel}</p>
        <div className="flex items-center justify-between">
          <h3 className={`text-sm font-medium text-zinc-100 truncate mr-2 ${task.completed ? 'line-through text-zinc-500' : ''}`}>
            {task.title}
          </h3>
          <div className="flex items-center gap-2">
            {task.completed && (
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-600/20">
                <Check className="w-4 h-4 text-green-400" />
              </span>
            )}
            <ChevronRight className="w-4 h-4 text-zinc-600" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function TaskList({ tasks, onComplete, onOpen }) {
  const listRef = useRef(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    if (scrolledRef.current || !listRef.current) return;
    const idx = getCurrentWeekIndex(tasks);
    const cards = listRef.current.children;
    if (cards[idx]) {
      cards[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
      scrolledRef.current = true;
    }
  }, [tasks]);

  return (
    <div ref={listRef} className="flex flex-col gap-3 px-4 pb-28 pt-2">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onComplete={onComplete}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
