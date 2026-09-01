import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = 'h3ll0_u53r_s3cr3t_k3y_2026';

export const cryptoStorage = {
  setItem: (key: string, data: any) => {
    try {
      const jsonStr = JSON.stringify(data);
      const encrypted = CryptoJS.AES.encrypt(jsonStr, ENCRYPTION_KEY).toString();
      localStorage.setItem(key, encrypted);
    } catch (e) {
      console.error('Erro ao criptografar dados:', e);
    }
  },

  getItem: (key: string, defaultValue: any = null) => {
    try {
      const encrypted = localStorage.getItem(key);
      if (!encrypted) return defaultValue;
      
      // If data is not encrypted (from previous version), try to parse it normally first
      if (encrypted.startsWith('[') || encrypted.startsWith('{')) {
        return JSON.parse(encrypted);
      }

      const decrypted = CryptoJS.AES.decrypt(encrypted, ENCRYPTION_KEY);
      const jsonStr = decrypted.toString(CryptoJS.enc.Utf8);
      
      if (!jsonStr) return defaultValue;
      return JSON.parse(jsonStr);
    } catch (e) {
      console.error('Erro ao descriptografar dados:', e);
      return defaultValue;
    }
  },

  removeItem: (key: string) => {
    localStorage.removeItem(key);
  }
};
