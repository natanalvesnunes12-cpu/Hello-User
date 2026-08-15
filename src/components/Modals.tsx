import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppFile, AppNote } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (file: AppFile) => void;
  t: (key: any) => string;
}

export function UploadModal({ isOpen, onClose, onSave, t }: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');

  const handleSave = () => {
    if (!file) {
      alert(t('chooseFile'));
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      onSave({
        id: Date.now(),
        name: file.name,
        size: file.size,
        type: file.type,
        data: dataUrl,
        password: password || undefined,
        favorite: false,
        trash: false,
        date: new Date().toLocaleDateString('pt-BR'),
      });
      setFile(null);
      setPassword('');
      onClose();
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="modal-box-custom rounded-[22px] p-[28px] w-full max-w-[440px]"
          >
            <h2 className="mb-[22px] text-[21px] font-bold text-white tracking-tight">{t('addFile')}</h2>
            
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full p-[13px_14px] mb-[12px] text-white bg-white/[0.045] border border-white/[0.09] rounded-[11px] text-[13px] transition-all duration-200 focus:border-white/[0.25] focus:bg-white/[0.065] outline-none file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-white/10 file:text-white hover:file:bg-white/20"
            />
            
            <input
              type="password"
              placeholder={t('passwordOptional')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-[13px_14px] mb-[12px] text-white bg-white/[0.045] border border-white/[0.09] rounded-[11px] text-[13px] transition-all duration-200 focus:border-white/[0.25] focus:bg-white/[0.065] outline-none placeholder:text-[#666]"
            />
            
            <div className="flex gap-[10px] mt-[8px]">
              <button
                onClick={onClose}
                className="flex-1 p-[12px] rounded-[11px] font-[700] transition-all duration-200 text-[#aaa] bg-white/[0.045] border border-white/[0.08] hover:text-white hover:bg-white/[0.08] text-[13px] cursor-pointer"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleSave}
                className="flex-1 p-[12px] rounded-[11px] font-[700] transition-all duration-200 text-black bg-white border-none hover:-translate-y-[2px] hover:shadow-[0_8px_25px_rgba(255,255,255,0.1)] text-[13px] cursor-pointer"
              >
                {t('save')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: AppNote) => void;
  t: (key: any) => string;
}

export function NoteModal({ isOpen, onClose, onSave, t }: NoteModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [password, setPassword] = useState('');

  const handleSave = () => {
    if (!title.trim()) {
      alert(t('enterTitle'));
      return;
    }
    onSave({
      id: Date.now(),
      title,
      content,
      password: password || undefined,
      favorite: false,
      trash: false,
      date: new Date().toLocaleDateString('pt-BR'),
    });
    setTitle('');
    setContent('');
    setPassword('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="modal-box-custom rounded-[22px] p-[28px] w-full max-w-[440px]"
          >
            <h2 className="mb-[22px] text-[21px] font-bold text-white tracking-tight">{t('newNoteTitle')}</h2>
            
            <input
              type="text"
              placeholder={t('noteTitle')}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-[13px_14px] mb-[12px] text-white bg-white/[0.045] border border-white/[0.09] rounded-[11px] text-[13px] transition-all duration-200 focus:border-white/[0.25] focus:bg-white/[0.065] outline-none placeholder:text-[#666]"
            />
            
            <textarea
              placeholder={t('noteContent')}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-[13px_14px] mb-[12px] text-white bg-white/[0.045] border border-white/[0.09] rounded-[11px] text-[13px] transition-all duration-200 focus:border-white/[0.25] focus:bg-white/[0.065] outline-none min-h-[150px] resize-y placeholder:text-[#666]"
            />

            <input
              type="password"
              placeholder={t('passwordOptional')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-[13px_14px] mb-[12px] text-white bg-white/[0.045] border border-white/[0.09] rounded-[11px] text-[13px] transition-all duration-200 focus:border-white/[0.25] focus:bg-white/[0.065] outline-none placeholder:text-[#666]"
            />
            
            <div className="flex gap-[10px] mt-[8px]">
              <button
                onClick={onClose}
                className="flex-1 p-[12px] rounded-[11px] font-[700] transition-all duration-200 text-[#aaa] bg-white/[0.045] border border-white/[0.08] hover:text-white hover:bg-white/[0.08] text-[13px] cursor-pointer"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleSave}
                className="flex-1 p-[12px] rounded-[11px] font-[700] transition-all duration-200 text-black bg-white border-none hover:-translate-y-[2px] hover:shadow-[0_8px_25px_rgba(255,255,255,0.1)] text-[13px] cursor-pointer"
              >
                {t('saveNote')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
