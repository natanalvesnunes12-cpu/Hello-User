import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { ToastNotification } from '../types';

interface ToastContainerProps {
  toasts: ToastNotification[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[99999] flex flex-col gap-2 pointer-events-none max-w-[360px] w-full">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isError = toast.type === 'error';
          const isWarning = toast.type === 'warning';
          const isInfo = toast.type === 'info';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl text-sm font-medium ${
                isError
                  ? 'bg-[#1e1111]/90 border-red-500/30 text-red-200'
                  : isWarning
                  ? 'bg-[#1e1910]/90 border-amber-500/30 text-amber-200'
                  : isInfo
                  ? 'bg-[#10141f]/90 border-blue-500/30 text-blue-200'
                  : 'bg-zinc-900/95 border-white/15 text-zinc-100 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
              }`}
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                {isError ? (
                  <AlertCircle size={17} className="text-red-400 shrink-0" />
                ) : isWarning ? (
                  <AlertTriangle size={17} className="text-amber-400 shrink-0" />
                ) : isInfo ? (
                  <Info size={17} className="text-blue-400 shrink-0" />
                ) : (
                  <CheckCircle2 size={17} className="text-emerald-400 shrink-0" />
                )}
                <span className="truncate">{toast.message}</span>
              </div>
              <button
                onClick={() => onDismiss(toast.id)}
                className="opacity-60 hover:opacity-100 text-zinc-400 hover:text-white transition-opacity p-0.5"
                title="Fechar"
              >
                <X size={15} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
