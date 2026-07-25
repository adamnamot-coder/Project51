import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Calendar, Undo2 } from 'lucide-react';

export default function TaskDetail({ task, onClose, onComplete, onUncomplete }) {
  if (!task) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/70 flex items-end justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg bg-surface rounded-t-3xl p-6 pb-10"
        >
          {/* Handle */}
          <div className="flex justify-center mb-4">
            <div className="w-10 h-1 rounded-full bg-zinc-700" />
          </div>

          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs text-zinc-500 flex items-center gap-1 mb-1">
                <Calendar className="w-3 h-3" />
                {task.dateLabel}
              </p>
              <h2 className="text-xl font-semibold text-white">{task.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-surface-light hover:bg-surface-lighter transition-colors"
            >
              <X className="w-5 h-5 text-zinc-400" />
            </button>
          </div>

          {/* Description */}
          <div className="bg-surface-light rounded-xl p-4 mb-6">
            <p className="text-sm text-zinc-400 leading-relaxed">
              {task.description}
            </p>
          </div>

          {/* Status / Action */}
          {task.completed ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 px-4 py-3 bg-green-900/20 rounded-xl border border-green-800/30">
                <Check className="w-5 h-5 text-green-400" />
                <span className="text-sm text-green-400">
                  Splněno {task.completedAt ? new Date(task.completedAt).toLocaleDateString('cs-CZ') : ''}
                </span>
              </div>
              <button
                onClick={() => onUncomplete(task.id)}
                className="w-full py-3 rounded-xl bg-surface-light hover:bg-surface-lighter text-zinc-400 text-sm font-medium transition-colors active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Undo2 className="w-4 h-4" />
                Vrátit zpět
              </button>
            </div>
          ) : (
            <button
              onClick={() => onComplete(task.id)}
              className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-medium transition-colors active:scale-[0.98]"
            >
              Označit jako splněné
            </button>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
