import React, { useState } from 'react';
import { 
  User, 
  Camera, 
  Save, 
  Sparkles, 
  Code2, 
  Rocket, 
  Folder, 
  FileText, 
  Lightbulb, 
  Github, 
  Globe, 
  Linkedin,
  Twitter,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppUser } from '../types';

interface ProfileViewProps {
  currentUser: AppUser | null;
  onUpdateProfile: (updatedUser: AppUser) => void;
  stats: {
    codes: number;
    files: number;
    notes: number;
    projects: number;
    ideas: number;
  };
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

export function ProfileView({
  currentUser,
  onUpdateProfile,
  stats,
  showToast,
  t
}: ProfileViewProps) {
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || 'Entusiasta de tecnologia, código limpo e sistemas digitais.');
  const [role, setRole] = useState(currentUser?.role || 'Desenvolvedor & Criador Digital');
  const [photo, setPhoto] = useState(currentUser?.photo || '');
  const [skills, setSkills] = useState(currentUser?.skills?.join(', ') || 'React, TypeScript, UI/UX, Python, Git');
  const [github, setGithub] = useState(currentUser?.socialLinks?.github || '');
  const [linkedin, setLinkedin] = useState(currentUser?.socialLinks?.linkedin || '');
  const [twitter, setTwitter] = useState(currentUser?.socialLinks?.twitter || '');
  const [website, setWebsite] = useState(currentUser?.socialLinks?.website || '');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Selecione uma imagem válida', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result as string);
      showToast(t('photoChanged'), 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const updated: AppUser = {
      ...currentUser,
      name: name.trim(),
      bio: bio.trim(),
      role: role.trim(),
      photo: photo.trim() || undefined,
      skills: skills.split(',').map(s => s.trim()).filter(Boolean),
      socialLinks: {
        github: github.trim() || undefined,
        linkedin: linkedin.trim() || undefined,
        twitter: twitter.trim() || undefined,
        website: website.trim() || undefined,
      }
    };

    onUpdateProfile(updated);
    showToast(t('profileSaved'), 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <User className="text-indigo-400" size={28} />
          <span>{t('profileTitle')}</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          {t('profileSubtitle')}
        </p>
      </div>

      {/* Main Profile Card */}
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900/80 border border-white/10 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-white/10">
          {/* Avatar with Camera Button */}
          <div className="relative group">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-zinc-800 border-2 border-white/20 shadow-xl flex items-center justify-center text-white text-3xl font-extrabold">
              {photo ? (
                <img src={photo} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <span>{name ? name.charAt(0).toUpperCase() : 'V'}</span>
              )}
            </div>

            <label className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-lg transition-all hover:scale-110">
              <Camera size={16} />
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>

          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {name || 'Visitante'}
            </h2>
            <p className="text-indigo-400 text-sm font-medium mt-0.5">
              {role}
            </p>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-xl leading-relaxed">
              {bio}
            </p>
          </div>
        </div>

        {/* User Stats Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 py-6 border-b border-white/10 text-center">
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
            <div className="text-xl sm:text-2xl font-black text-indigo-400">{stats.codes}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">{t('codes')}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
            <div className="text-xl sm:text-2xl font-black text-pink-400">{stats.files}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">{t('files')}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
            <div className="text-xl sm:text-2xl font-black text-emerald-400">{stats.notes}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">{t('notes')}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
            <div className="text-xl sm:text-2xl font-black text-amber-400">{stats.projects}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">{t('projects')}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-xl sm:text-2xl font-black text-yellow-400">{stats.ideas}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">{t('ideas')}</div>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSave} className="pt-6 space-y-5">
          <h3 className="text-base font-bold text-white mb-2">Editar Informações Pessoais</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t('userName')}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-zinc-800/80 border border-white/10 text-white text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t('userRole')}</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-zinc-800/80 border border-white/10 text-white text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t('userBio')}</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-zinc-800/80 border border-white/10 text-white text-sm outline-none focus:border-indigo-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t('userSkills')}</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="React, TypeScript, UI/UX, Node.js..."
              className="w-full h-11 px-3.5 rounded-xl bg-zinc-800/80 border border-white/10 text-white text-sm outline-none focus:border-indigo-500"
            />
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 mb-1.5">
                <Github size={14} /> <span>GitHub</span>
              </label>
              <input
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full h-10 px-3 rounded-xl bg-zinc-800/80 border border-white/10 text-white text-xs outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 mb-1.5">
                <Globe size={14} /> <span>Website / Portfólio</span>
              </label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://..."
                className="w-full h-10 px-3 rounded-xl bg-zinc-800/80 border border-white/10 text-white text-xs outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(99,102,241,0.35)] transition-all cursor-pointer"
            >
              <Save size={16} />
              <span>{t('save')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
