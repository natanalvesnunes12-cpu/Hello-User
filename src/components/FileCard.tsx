import React from 'react';
import { AppFile, AppNote } from '../types';
import { formatSize } from '../utils';
import { FileIcon, FileText, Image, Film, Music, Lock, Star, Book, Trash2 } from 'lucide-react';

interface FileCardProps {
  item: AppFile | AppNote;
  isNote?: boolean;
  onToggleFavorite: (e: React.MouseEvent, id: number) => void;
  onClick: (item: AppFile | AppNote) => void;
  onRestore?: (e: React.MouseEvent, id: number) => void;
  onDelete?: (e: React.MouseEvent, id: number) => void;
  t: (key: any) => string;
}

export function FileCard({ item, isNote, onToggleFavorite, onClick, onRestore, onDelete, t }: FileCardProps) {
  const isImage = !isNote && (item as AppFile).type?.startsWith('image/');
  const imageUrl = isImage ? (item as AppFile).data : null;
  const isLocked = !!item.password;

  const getIcon = () => {
    if (isNote) return <FileText size={28} className="text-gray-200" />;
    
    const type = (item as AppFile).type || '';
    if (type.startsWith('image/')) return <Image size={28} className="text-blue-300" />;
    if (type.includes('pdf')) return <Book size={28} className="text-red-400" />;
    if (type.includes('video')) return <Film size={28} className="text-purple-300" />;
    if (type.includes('audio')) return <Music size={28} className="text-green-300" />;
    
    return <FileIcon size={28} className="text-gray-300" />;
  };

  const displayName = isNote ? (item as AppNote).title : (item as AppFile).name;
  const sizeOrStatus = isNote ? t('note') : formatSize((item as AppFile).size);

  return (
    <div 
      onClick={() => onClick(item)}
      className="file-card-custom relative overflow-hidden rounded-[18px] p-[21px] min-h-[185px] flex flex-col cursor-pointer group"
    >
      {imageUrl && (
        <>
          <div 
            className={`absolute inset-0 z-0 transition-opacity duration-300 bg-cover bg-center ${isLocked ? 'opacity-30 blur-xl grayscale' : 'opacity-20 group-hover:opacity-40'}`}
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </>
      )}

      {item.password && (
        <div className="absolute top-[16px] right-[16px] text-[14px] opacity-100 z-20 text-white bg-black/40 p-2 rounded-full backdrop-blur-md">
          <Lock size={14} />
        </div>
      )}
      
      <div className="w-[58px] h-[58px] flex items-center justify-center mb-[25px] rounded-[15px] bg-white/[0.055] border border-white/[0.07] shrink-0 z-10 overflow-hidden relative">
        {imageUrl && !isLocked ? (
          <img src={imageUrl} alt={displayName} className="w-full h-full object-cover" />
        ) : imageUrl && isLocked ? (
          <div className="w-full h-full relative">
            <img src={imageUrl} alt={displayName} className="w-full h-full object-cover blur-md grayscale opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <Lock size={20} className="text-white drop-shadow-md" />
            </div>
          </div>
        ) : (
          getIcon()
        )}
      </div>
      
      <div className="mt-auto relative z-10">
        <div className="text-[14px] font-[700] text-[#eee] break-words leading-[1.4] line-clamp-2">
          {displayName}
        </div>
        
        <div className="mt-[8px] text-[11px] text-[#666]">
          {sizeOrStatus} • {item.date}
        </div>
      </div>
      
      {!item.trash && (
        <div className="absolute right-[16px] bottom-[15px] flex gap-[8px] z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          {onDelete && (
            <div 
              onClick={(e) => onDelete(e, item.id)}
              className="text-[17px] opacity-70 transition-all duration-200 hover:scale-125 hover:opacity-100 text-[#ff4444] p-[4px]"
            >
              <Trash2 size={16} />
            </div>
          )}
          <div 
            onClick={(e) => onToggleFavorite(e, item.id)}
            className={`text-[17px] transition-all duration-200 hover:scale-125 p-[4px] ${item.favorite ? 'text-yellow-400 opacity-100' : 'text-white opacity-70 hover:opacity-100'}`}
          >
            <Star size={16} fill={item.favorite ? "currentColor" : "none"} />
          </div>
        </div>
      )}

      {!item.trash && item.favorite && (
        <div className="absolute right-[20px] bottom-[19px] z-10 group-hover:hidden text-yellow-400">
           <Star size={16} fill="currentColor" />
        </div>
      )}

      {item.trash && (
        <div className="absolute right-[16px] bottom-[15px] flex gap-[8px] z-10">
          {onDelete && (
            <div 
              onClick={(e) => onDelete(e, item.id)}
              className="text-[17px] transition-all duration-200 hover:scale-125 hover:opacity-100 text-[#ff4444] p-[4px] cursor-pointer"
            >
              <Trash2 size={16} />
            </div>
          )}
          {onRestore && (
            <button
              onClick={(e) => onRestore(e, item.id)}
              className="text-xs font-bold bg-[#1e1e1e] hover:bg-[#2a2a2a] border border-[#333] px-3 py-1.5 rounded-lg transition cursor-pointer text-white"
            >
              {t('restoreAction')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
