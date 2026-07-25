import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { loadTasks, saveTasks } from './data';
import TaskList from './components/TaskList';
import TaskDetail from './components/TaskDetail';
import CircleProgress from './components/CircleProgress';
import StatsView from './components/StatsView';
import BottomNav from './components/BottomNav';

const tabVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

function App() {
  const [tasks, setTasks] = useState(() => loadTasks());
  const [activeTab, setActiveTab] = useState('list');
  const [selectedTask, setSelectedTask] = useState(null);

  const handleComplete = useCallback((id) => {
    setTasks((prev) => {
      const updated = prev.map((t) =>
        t.id === id ? { ...t, completed: true, completedAt: new Date().toISOString() } : t
      );
      saveTasks(updated);
      return updated;
    });
    setSelectedTask((prev) => {
      if (prev?.id === id) return { ...prev, completed: true, completedAt: new Date().toISOString() };
      return prev;
    });
  }, []);

  const handleUncomplete = useCallback((id) => {
    setTasks((prev) => {
      const updated = prev.map((t) =>
        t.id === id ? { ...t, completed: false, completedAt: null } : t
      );
      saveTasks(updated);
      return updated;
    });
    setSelectedTask((prev) => {
      if (prev?.id === id) return { ...prev, completed: false, completedAt: null };
      return prev;
    });
  }, []);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="min-h-dvh bg-zinc-950 text-white flex flex-col max-w-lg mx-auto relative">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/50 px-4 py-3">
        <h1 className="text-center text-lg font-bold tracking-[0.3em] text-zinc-100">
          PROJECT 51
        </h1>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'list' && (
            <motion.div key="list" {...tabVariants} transition={{ duration: 0.2 }}>
              <TaskList
                tasks={tasks}
                onComplete={handleComplete}
                onOpen={setSelectedTask}
              />
            </motion.div>
          )}
          {activeTab === 'progress' && (
            <motion.div key="progress" {...tabVariants} transition={{ duration: 0.2 }} className="flex-1 min-h-[70vh]">
              <CircleProgress tasks={tasks} />
            </motion.div>
          )}
          {activeTab === 'stats' && (
            <motion.div key="stats" {...tabVariants} transition={{ duration: 0.2 }}>
              <StatsView tasks={tasks} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        completedCount={completedCount}
        total={tasks.length}
      />

      {/* Task Detail Modal */}
      {selectedTask && (
        <TaskDetail
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onComplete={handleComplete}
          onUncomplete={handleUncomplete}
        />
      )}
    </div>
  );
}

export default App;
