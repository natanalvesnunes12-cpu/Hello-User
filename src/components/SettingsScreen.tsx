import React, { useState, useEffect } from 'react';
import { User, Camera } from 'lucide-react';
import { Language } from '../i18n';
import { cryptoStorage } from '../utils/cryptoStorage';

interface SettingsScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onLogout: () => void;
  currentUser: any;
  onUpdateUser: (user: any) => void;
  t: (key: any) => string;
}

export function SettingsScreen({ language, onLanguageChange, onLogout, currentUser, onUpdateUser, t }: SettingsScreenProps) {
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

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      mostrarAviso("Por favor, selecione uma imagem válida.");
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      onUpdateUser({ ...currentUser, photo: dataUrl });
      mostrarAviso("Foto de perfil atualizada ✓");
    };
    reader.readAsDataURL(file);
    e.target.value = ''; // Reset input
  };

  const handleChangePassword = () => {
    const senha = prompt("Digite a nova senha:");
    if (!senha) return;
    if (senha.length < 6) {
      mostrarAviso("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    
    if (currentUser?.email) {
      const users = cryptoStorage.getItem('helloMockUsers', {});
      if (users[currentUser.email]) {
        users[currentUser.email].password = senha;
        cryptoStorage.setItem('helloMockUsers', users);
        onUpdateUser({ ...currentUser, password: senha });
        mostrarAviso("Senha alterada com sucesso ✓");
        return;
      }
    }
    mostrarAviso("A alteração de senha precisa ser conectada ao sistema de conta.");
  };

  const handleDeleteAccount = () => {
    if (confirm("ATENÇÃO!\n\nDeseja realmente excluir sua conta?")) {
      if (confirm("Esta ação é permanente e excluirá todos os seus arquivos. Continuar?")) {
        // Clear UI config
        Object.keys(config).forEach(id => {
          localStorage.removeItem(`helloUser_${id}`);
        });
        
        if (currentUser?.id) {
          // Clear user's encrypted files and notes
          cryptoStorage.removeItem(`helloUserFiles_${currentUser.id}`);
          cryptoStorage.removeItem(`helloUserNotes_${currentUser.id}`);
          
          // Remove from mock DB
          if (currentUser.email) {
            const users = cryptoStorage.getItem('helloMockUsers', {});
            delete users[currentUser.email];
            cryptoStorage.setItem('helloMockUsers', users);
          }
        }
        
        mostrarAviso("Conta excluída com sucesso.");
        setTimeout(() => {
          onLogout();
        }, 1000);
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
        <div className="flex items-center gap-[15px] mb-[22px]">
          <div className="relative group cursor-pointer w-[56px] h-[56px]">
            {currentUser?.photo ? (
              <img src={currentUser.photo} alt={currentUser.name} className="w-full h-full rounded-[14px] object-cover border border-white/[0.1] bg-[#111]" />
            ) : (
              <div className="w-full h-full flex items-center justify-center rounded-[14px] bg-white/[0.06] border border-white/[0.1]">
                <User size={24} className="text-[#888]" />
              </div>
            )}
            <div className="absolute inset-0 bg-black/60 rounded-[14px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={20} className="text-white" />
            </div>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handlePhotoUpload} 
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              title="Trocar foto de perfil"
            />
          </div>
          <div>
            <h2 className="text-[19px] font-bold tracking-tight">{t('account')}</h2>
            <p className="text-[#777] text-[13px] mt-[2px]">{t('accountDesc')}</p>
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

      <div className="py-[25px] pb-[10px] text-[#555] text-[12px]">
        Hello, User © 2026
      </div>

      <div className="text-white/[0.02] text-[10px] select-text cursor-default mt-[100px] text-center pb-[50px]">
        {t('easterEgg')}
      </div>
    </div>
  );
}
