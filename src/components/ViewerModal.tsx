import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppFile, AppNote } from '../types';
import { Download, X } from 'lucide-react';

interface ViewerModalProps {
  item: AppFile | AppNote | null;
  onClose: () => void;
  t: (key: any) => string;
}

export function ViewerModal({ item, onClose, t }: ViewerModalProps) {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');

  // Reset state when a new item is opened
  React.useEffect(() => {
    if (item) {
      setPassword('');
      setError('');
      setAuthenticated(!item.password);
    }
  }, [item]);

  if (!item) return null;

  const isNote = 'title' in item;
  const title = isNote ? (item as AppNote).title : (item as AppFile).name;

  const handleAuthenticate = () => {
    if (password === item.password) {
      setAuthenticated(true);
      setError('');
    } else {
      setError(t('wrongPassword'));
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/75 backdrop-blur-[12px] flex items-center justify-center z-[1000] p-[20px]"
      >
        <motion.div
          initial={{ scale: 0.97, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.97, y: 15, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="modal-box-custom relative rounded-[22px] p-[28px] w-full max-w-2xl max-h-[90vh] flex flex-col"
        >
          <button 
            onClick={onClose}
            className="absolute top-[28px] right-[28px] p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-white"
          >
            <X size={18} />
          </button>
          
          <h2 className="text-[21px] font-bold pr-10 mb-[22px] tracking-tight truncate">{title}</h2>

          {!authenticated ? (
            <div className="flex flex-col items-center justify-center py-10">
              <div className="text-4xl mb-4">🔒</div>
              <p className="mb-4 text-[#777]">{t('passwordProtected')}</p>
              <input
                type="password"
                placeholder={t('password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAuthenticate()}
                className="w-full max-w-xs p-[13px_14px] mb-[12px] text-white bg-white/[0.045] border border-white/[0.09] rounded-[11px] text-[13px] transition-all duration-200 focus:border-white/[0.25] focus:bg-white/[0.065] outline-none text-center placeholder:text-[#666]"
              />
              {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
              <button
                onClick={handleAuthenticate}
                className="w-full max-w-xs p-[12px] rounded-[11px] font-[700] transition-all duration-200 text-black bg-white border-none hover:-translate-y-[2px] hover:shadow-[0_8px_25px_rgba(255,255,255,0.1)] text-[13px] cursor-pointer mt-[8px]"
              >
                {t('unlock')}
              </button>
            </div>
          ) : (
            <div className="overflow-y-auto flex-1 custom-scrollbar">
              {isNote ? (
                <div className="bg-white/[0.045] border border-white/[0.09] p-[20px] rounded-[11px] whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#eee]">
                  {(item as AppNote).content}
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <a
                    href={(item as AppFile).data}
                    download={(item as AppFile).name}
                    className="flex items-center gap-[8px] p-[12px_18px] rounded-[11px] font-[700] transition-all duration-200 text-black bg-white border-none hover:-translate-y-[2px] hover:shadow-[0_8px_25px_rgba(255,255,255,0.1)] text-[13px] cursor-pointer mb-[24px]"
                  >
                    <Download size={18} />
                    {t('download')}
                  </a>
                  
                  {(item as AppFile).type.startsWith('image/') && (
                    <img 
                      src={(item as AppFile).data} 
                      alt={(item as AppFile).name}
                      className="max-w-full rounded-[11px] object-contain border border-white/[0.09] max-h-[50vh]"
                    />
                  )}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
