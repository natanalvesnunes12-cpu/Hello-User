import React, { useState, useEffect } from 'react';
import { User, Palette, Globe, Lock, Folder, HardDrive, Bell, Brain, Info } from 'lucide-react';
import { Language, LANGUAGES } from '../i18n';

interface SettingsScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onLogout: () => void;
  currentUser: any;
  t: (key: any) => string;
}

export function SettingsScreen({ language, onLanguageChange, onLogout, currentUser, t }: SettingsScreenProps) {
  const [config, setConfig] = useState({
    username: currentUser?.name || '',
    email: currentUser?.email || '',
    theme: 'dark',
    animations: true,
    glass: true,
    autoLock: false,
    confirmDelete: true,
    fileView: 'grid',
    autoSave: true,
    trash: true,
    notifications: true,
    saveNotification: true,
    welcomeScreen: true,
    tips: true
  });

  const mostrarAviso = (texto: string) => {
    let aviso = document.getElementById("helloUserAviso");
    if (!aviso) {
      aviso = document.createElement("div");
      aviso.id = "helloUserAviso";
      aviso.style.position = "fixed";
      aviso.style.bottom = "25px";
      aviso.style.right = "25px";
      aviso.style.padding = "13px 18px";
      aviso.style.borderRadius = "12px";
      aviso.style.background = "#fff";
      aviso.style.color = "#000";
      aviso.style.fontSize = "13px";
      aviso.style.fontWeight = "bold";
      aviso.style.zIndex = "99999";
      aviso.style.boxShadow = "0 15px 40px rgba(0,0,0,.4)";
      aviso.style.transition = "opacity 0.3s ease";
      document.body.appendChild(aviso);
    }
    aviso.textContent = texto;
    aviso.style.opacity = "1";
    
    if ((aviso as any).timer) {
      clearTimeout((aviso as any).timer);
    }
    (aviso as any).timer = setTimeout(() => {
      aviso!.style.opacity = "0";
    }, 2500);
  };

  const aplicarConfiguracao = (id: string, valor: any) => {
    if (id === "theme") {
      document.body.classList.remove("tema-claro", "tema-escuro");
      if (valor === "light") document.body.classList.add("tema-claro");
      if (valor === "dark") document.body.classList.add("tema-escuro");
      if (valor === "auto") {
        const escuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.body.classList.add(escuro ? "tema-escuro" : "tema-claro");
      }
    }
    if (id === "animations") {
      if (valor === true || valor === "true") document.body.classList.remove("sem-animacoes");
      else document.body.classList.add("sem-animacoes");
    }
    if (id === "glass") {
      if (valor === true || valor === "true") document.body.classList.remove("sem-vidro");
      else document.body.classList.add("sem-vidro");
    }
    if (id === "fileView") {
      const arquivos = document.querySelector(".files-container");
      if (arquivos) {
        arquivos.classList.remove("modo-grade", "modo-lista");
        if (valor === "grid") arquivos.classList.add("modo-grade");
        if (valor === "list") arquivos.classList.add("modo-lista");
      }
    }
    if (id === "language") {
      onLanguageChange(valor as Language);
    }
  };

  const pedirPermissaoNotificacao = async () => {
    if (!("Notification" in window)) {
      mostrarAviso("Seu navegador não suporta notificações.");
      return;
    }
    const permissao = await Notification.requestPermission();
    if (permissao === "granted") {
      mostrarAviso("Notificações ativadas ✓");
    }
  };

  // Load config on mount
  useEffect(() => {
    const loadedConfig = { ...config };
    Object.keys(loadedConfig).forEach(key => {
      const val = localStorage.getItem(`helloUser_${key}`);
      if (val !== null) {
        if (typeof loadedConfig[key as keyof typeof config] === 'boolean') {
          (loadedConfig as any)[key] = val === 'true';
        } else {
          (loadedConfig as any)[key] = val;
        }
        aplicarConfiguracao(key, val);
      }
    });
    setConfig(loadedConfig);
  }, []);

  const updateConfig = (key: keyof typeof config, value: any) => {
    const newConfig = { ...config, [key]: value };
    setConfig(newConfig);
    localStorage.setItem(`helloUser_${key}`, String(value));
    aplicarConfiguracao(key, value);
    mostrarAviso("Configuração salva ✓");
    
    if (key === 'notifications' && value === true) {
      pedirPermissaoNotificacao();
    }
  };

  const handleClearCache = () => {
    if (confirm("Deseja limpar as configurações salvas neste navegador?")) {
      Object.keys(config).forEach(id => {
        localStorage.removeItem(`helloUser_${id}`);
      });
      mostrarAviso("Configurações limpas ✓");
      setTimeout(() => {
        window.location.reload();
      }, 800);
    }
  };

  const handleExportData = () => {
    const dataToExport = { ...config };
    const blob = new Blob([JSON.stringify(dataToExport, null, 4)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hello-user-configuracoes.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    mostrarAviso("Configurações exportadas ✓");
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string);
        const newConfig = { ...config };
        
        Object.keys(data).forEach(id => {
          if (id in config) {
            (newConfig as any)[id] = data[id];
            localStorage.setItem(`helloUser_${id}`, String(data[id]));
            aplicarConfiguracao(id, data[id]);
          }
        });
        setConfig(newConfig);
        mostrarAviso("Configurações importadas ✓");
      } catch (err) {
        console.error(err);
        mostrarAviso("Arquivo inválido.");
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
  };

  const handleFeedback = () => {
    const feedback = prompt("Digite seu feedback sobre o Hello, User:");
    if (feedback) {
      mostrarAviso("Obrigado pelo feedback! ❤️");
    }
  };

  const handleChangePassword = () => {
    const senha = prompt("Digite a nova senha:");
    if (!senha) return;
    if (senha.length < 6) {
      mostrarAviso("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    mostrarAviso("A alteração de senha precisa ser conectada ao sistema de conta.");
  };

  const handleDeleteAccount = () => {
    if (confirm("ATENÇÃO!\n\nDeseja realmente excluir sua conta?")) {
      if (confirm("Esta ação pode ser permanente.\n\nContinuar?")) {
        Object.keys(config).forEach(id => {
          localStorage.removeItem(`helloUser_${id}`);
        });
        mostrarAviso("Dados locais removidos.");
      }
    }
  };

  return (
    <div className="w-full max-w-[900px]">
      <div className="mb-[30px]">
        <h1 className="text-[30px] sm:text-[38px] font-bold tracking-[-1px] mb-[8px]">{t('settingsTitle')}</h1>
        <p className="text-[#777] text-[14px]">{t('settingsSubtitle')}</p>
      </div>

      {/* Conta */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <User size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('account')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('accountDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('usernameField')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('usernameDesc')}</p>
          </div>
          <input
            type="text"
            value={config.username}
            onChange={(e) => updateConfig('username', e.target.value)}
            placeholder={t('namePlaceholder') || "Seu nome"}
            className="w-full sm:w-[220px] p-[11px_13px] text-white bg-[#111] border border-white/[0.1] rounded-[10px] outline-none focus:border-white/[0.3] transition-colors"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('emailField')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('emailDesc')}</p>
          </div>
          <input
            type="email"
            value={config.email}
            onChange={(e) => updateConfig('email', e.target.value)}
            placeholder={t('emailPlaceholder') || "seu@email.com"}
            className="w-full sm:w-[220px] p-[11px_13px] text-white bg-[#111] border border-white/[0.1] rounded-[10px] outline-none focus:border-white/[0.3] transition-colors"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('changePass')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('changePassDesc')}</p>
          </div>
          <button onClick={handleChangePassword} className="p-[11px_17px] rounded-[10px] border border-white/[0.1] bg-white/[0.05] text-[#ddd] cursor-pointer hover:bg-white/[0.1] hover:text-white transition-colors">
            {t('changeBtn')}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('deleteAccount')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('deleteAccountDesc')}</p>
          </div>
          <button onClick={handleDeleteAccount} className="p-[11px_17px] rounded-[10px] border border-[#ff5050]/20 bg-white/[0.05] text-[#ff7777] cursor-pointer hover:bg-[#ff3c3c]/10 transition-colors">
            {t('deleteBtn')}
          </button>
        </div>
      </section>

      {/* Aparência */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <Palette size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('appearance')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('appearanceDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('themeField')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('themeDesc')}</p>
          </div>
          <select 
            value={config.theme} 
            onChange={(e) => updateConfig('theme', e.target.value)}
            className="w-full sm:w-[220px] p-[11px] text-white bg-[#111] border border-white/[0.1] rounded-[10px] outline-none cursor-pointer"
          >
            <option value="dark" className="bg-[#111] text-white">{t('themeDark')}</option>
            <option value="light" className="bg-[#111] text-white">{t('themeLight')}</option>
            <option value="auto" className="bg-[#111] text-white">{t('themeAuto')}</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('animationsField')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('animationsDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.animations} onChange={(e) => updateConfig('animations', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('glassField')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('glassDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.glass} onChange={(e) => updateConfig('glass', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>
      </section>

      {/* Idioma */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <Globe size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('languageSettings')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('languageDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('siteLanguage')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('siteLanguageDesc')}</p>
          </div>
          <select 
            value={language} 
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="w-full sm:w-[220px] p-[11px] text-white bg-[#111] border border-white/[0.1] rounded-[10px] outline-none cursor-pointer"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code} className="bg-[#111] text-white">{lang.label}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Privacidade */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <Lock size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('privacy')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('privacyDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('autoLock')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('autoLockDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.autoLock} onChange={(e) => updateConfig('autoLock', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('confirmDeleteSetting')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('confirmDeleteDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.confirmDelete} onChange={(e) => updateConfig('confirmDelete', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>
      </section>

      {/* Arquivos */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <Folder size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('filesSettings')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('filesSettingsDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('fileView')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('fileViewDesc')}</p>
          </div>
          <select 
            value={config.fileView} 
            onChange={(e) => updateConfig('fileView', e.target.value)}
            className="w-full sm:w-[220px] p-[11px] text-white bg-[#111] border border-white/[0.1] rounded-[10px] outline-none cursor-pointer"
          >
            <option value="grid" className="bg-[#111] text-white">{t('viewGrid')}</option>
            <option value="list" className="bg-[#111] text-white">{t('viewList')}</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('autoSave')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('autoSaveDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.autoSave} onChange={(e) => updateConfig('autoSave', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('trashSetting')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('trashDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.trash} onChange={(e) => updateConfig('trash', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>
      </section>

      {/* Armazenamento */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <HardDrive size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('storage')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('storageDesc')}</p>
          </div>
        </div>

        <div className="mt-[10px]">
          <div className="w-full h-[8px] bg-[#222] rounded-[20px] overflow-hidden">
            <div className="w-[32%] h-full bg-gradient-to-r from-[#555] to-white rounded-[20px]"></div>
          </div>
          <div className="flex justify-between mt-[9px] text-[#777] text-[12px]">
            <span>{t('storageUsed')}</span>
            <span>10 GB</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] mt-[10px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('clearCache')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('clearCacheDesc')}</p>
          </div>
          <button onClick={handleClearCache} className="p-[11px_17px] rounded-[10px] border border-white/[0.1] bg-white/[0.05] text-[#ddd] cursor-pointer hover:bg-white/[0.1] hover:text-white transition-colors">
            {t('clearBtn')}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('exportData')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('exportDataDesc')}</p>
          </div>
          <button onClick={handleExportData} className="p-[11px_17px] rounded-[10px] border border-white/[0.1] bg-white/[0.05] text-[#ddd] cursor-pointer hover:bg-white/[0.1] hover:text-white transition-colors">
            {t('exportBtn')}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('importData')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('importDataDesc')}</p>
          </div>
          <label className="p-[11px_17px] rounded-[10px] border border-white/[0.1] bg-white/[0.05] text-[#ddd] cursor-pointer hover:bg-white/[0.1] hover:text-white transition-colors text-center inline-block">
            {t('importBtn')}
            <input type="file" accept=".json" className="hidden" onChange={handleImportData} />
          </label>
        </div>
      </section>

      {/* Notificações */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <Bell size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('notificationsSettings')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('notificationsDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('notificationsAllow')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('notificationsAllowDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.notifications} onChange={(e) => updateConfig('notifications', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('saveNotify')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('saveNotifyDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.saveNotification} onChange={(e) => updateConfig('saveNotification', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>
      </section>

      {/* Experiência */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <Brain size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('experience')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('experienceDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('welcomeScreenSetting')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('welcomeScreenDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.welcomeScreen} onChange={(e) => updateConfig('welcomeScreen', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('tips')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('tipsDesc')}</p>
          </div>
          <label className="relative w-[48px] h-[26px] shrink-0 cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={config.tips} onChange={(e) => updateConfig('tips', e.target.checked)} />
            <div className="absolute inset-0 bg-[#292929] rounded-[30px] transition-colors peer-checked:bg-white before:absolute before:content-[''] before:w-[20px] before:h-[20px] before:left-[3px] before:top-[3px] before:bg-[#777] before:rounded-full before:transition-transform peer-checked:before:translate-x-[22px] peer-checked:before:bg-black"></div>
          </label>
        </div>
      </section>

      {/* Sobre */}
      <section className="mb-[20px] p-[22px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] border border-white/[0.08] rounded-[18px]">
        <div className="flex items-center gap-[12px] mb-[18px]">
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[11px] bg-white/[0.06]">
            <Info size={20} />
          </div>
          <div>
            <h2 className="text-[17px] font-bold">{t('about')}</h2>
            <p className="text-[#666] text-[12px] mt-[4px]">{t('aboutDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('version')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">Hello, User v1.0.0</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px] border-b border-white/[0.05]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('privacyPolicy')}</h3>
          </div>
          <button onClick={() => alert('Página de privacidade em breve.')} className="p-[11px_17px] rounded-[10px] border border-white/[0.1] bg-white/[0.05] text-[#ddd] cursor-pointer hover:bg-white/[0.1] hover:text-white transition-colors">
            {t('openBtn')}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] py-[15px]">
          <div className="flex-1">
            <h3 className="text-[14px] font-bold mb-[5px]">{t('sendFeedback')}</h3>
            <p className="text-[#666] text-[12px] leading-[1.5]">{t('sendFeedbackDesc')}</p>
          </div>
          <button onClick={handleFeedback} className="p-[11px_17px] rounded-[10px] border border-white/[0.1] bg-white/[0.05] text-[#ddd] cursor-pointer hover:bg-white/[0.1] hover:text-white transition-colors">
            {t('sendBtn')}
          </button>
        </div>
      </section>

      <div className="py-[25px] pb-[10px] text-[#555] text-[12px]">
        Hello, User © 2026
      </div>
    </div>
  );
}
