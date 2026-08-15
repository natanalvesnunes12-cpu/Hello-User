const fs = require('fs');

const userTranslations = {
    fr: { welcome: "Bonjour, utilisateur !", subtitle: "Bienvenue sur notre site.", loginBtn: "Connexion", loginTab: "Connexion", user: "Profil", logout: "Déconnexion" },
    de: { welcome: "Hallo, Benutzer!", subtitle: "Willkommen auf unserer Website.", loginBtn: "Anmelden", loginTab: "Anmelden", user: "Profil", logout: "Abmelden" },
    it: { welcome: "Ciao, utente!", subtitle: "Benvenuto sul nostro sito.", loginBtn: "Accedi", loginTab: "Accedi", user: "Profilo", logout: "Esci" },
    ja: { welcome: "こんにちは、ユーザーさん！", subtitle: "私たちのサイトへようこそ。", loginBtn: "ログイン", loginTab: "ログイン", user: "プロフィール", logout: "ログアウト" },
    ko: { welcome: "안녕하세요, 사용자님!", subtitle: "저희 사이트에 오신 것을 환영합니다.", loginBtn: "로그인", loginTab: "로그인", user: "프로필", logout: "로그아웃" },
    zh: { welcome: "你好，用户！", subtitle: "欢迎来到我们的网站。", loginBtn: "登录", loginTab: "登录", user: "个人资料", logout: "退出" },
    ru: { welcome: "Здравствуйте, пользователь!", subtitle: "Добро пожаловать на наш сайт.", loginBtn: "Войти", loginTab: "Войти", user: "Профиль", logout: "Выйти" },
    ar: { welcome: "مرحباً أيها المستخدم!", subtitle: "مرحباً بك في موقعنا.", loginBtn: "تسجيل الدخول", loginTab: "تسجيل الدخول", user: "الملف الشخصي", logout: "تسجيل الخروج" },
    hi: { welcome: "नमस्ते, उपयोगकर्ता!", subtitle: "हमारी वेबसाइट पर आपका स्वागत है।", loginBtn: "लॉग इन", loginTab: "लॉग इन", user: "प्रोफ़ाइल", logout: "लॉग आउट" },
    tr: { welcome: "Merhaba, kullanıcı!", subtitle: "Web sitemize hoş geldiniz.", loginBtn: "Giriş Yap", loginTab: "Giriş Yap", user: "Profil", logout: "Çıkış Yap" },
    nl: { welcome: "Hallo, gebruiker!", subtitle: "Welkom op onze website.", loginBtn: "Inloggen", loginTab: "Inloggen", user: "Profiel", logout: "Uitloggen" },
    pl: { welcome: "Witaj, użytkowniku!", subtitle: "Witamy na naszej stronie.", loginBtn: "Zaloguj się", loginTab: "Zaloguj się", user: "Profil", logout: "Wyloguj się" },
    uk: { welcome: "Привіт, користувачу!", subtitle: "Ласкаво просимо на наш сайт.", loginBtn: "Увійти", loginTab: "Увійти", user: "Профіль", logout: "Вийти" },
    vi: { welcome: "Xin chào, người dùng!", subtitle: "Chào mừng bạn đến với trang web.", loginBtn: "Đăng nhập", loginTab: "Đăng nhập", user: "Hồ sơ", logout: "Đăng xuất" },
    th: { welcome: "สวัสดี ผู้ใช้!", subtitle: "ยินดีต้อนรับสู่เว็บไซต์ของเรา", loginBtn: "เข้าสู่ระบบ", loginTab: "เข้าสู่ระบบ", user: "โปรไฟล์", logout: "ออกจากระบบ" },
    id: { welcome: "Halo, pengguna!", subtitle: "Selamat datang di situs kami.", loginBtn: "Masuk", loginTab: "Masuk", user: "Profil", logout: "Keluar" },
    ms: { welcome: "Helo, pengguna!", subtitle: "Selamat datang ke laman kami.", loginBtn: "Log masuk", loginTab: "Log masuk", user: "Profil", logout: "Log keluar" },
    sv: { welcome: "Hej, användare!", subtitle: "Välkommen till vår webbplats.", loginBtn: "Logga in", loginTab: "Logga in", user: "Profil", logout: "Logga ut" },
    no: { welcome: "Hei, bruker!", subtitle: "Velkommen til nettstedet vårt.", loginBtn: "Logg inn", loginTab: "Logg inn", user: "Profil", logout: "Logg ut" },
    da: { welcome: "Hej, bruger!", subtitle: "Velkommen til vores hjemmeside.", loginBtn: "Log ind", loginTab: "Log ind", user: "Profil", logout: "Log ud" },
    fi: { welcome: "Hei, käyttäjä!", subtitle: "Tervetuloa verkkosivustollemme.", loginBtn: "Kirjaudu", loginTab: "Kirjaudu", user: "Profiili", logout: "Kirjaudu ulos" },
    cs: { welcome: "Ahoj, uživateli!", subtitle: "Vítejte na našem webu.", loginBtn: "Přihlásit se", loginTab: "Přihlásit se", user: "Profil", logout: "Odhlásit se" },
    el: { welcome: "Γεια σου, χρήστη!", subtitle: "Καλώς ήρθατε στην ιστοσελίδα μας.", loginBtn: "Σύνδεση", loginTab: "Σύνδεση", user: "Προφίλ", logout: "Αποσύνδεση" },
    he: { welcome: "שלום, משתמש!", subtitle: "ברוכים הבאים לאתר שלנו.", loginBtn: "התחברות", loginTab: "התחברות", user: "פרופיל", logout: "התנתקות" },
    ro: { welcome: "Salut, utilizator!", subtitle: "Bine ai venit pe site-ul nostru.", loginBtn: "Autentificare", loginTab: "Autentificare", user: "Profil", logout: "Deconectare" },
    hu: { welcome: "Üdvözlöm, felhasználó!", subtitle: "Üdvözöljük weboldalunkon.", loginBtn: "Bejelentkezés", loginTab: "Bejelentkezés", user: "Profil", logout: "Kijelentkezés" },
    sk: { welcome: "Ahoj, používateľ!", subtitle: "Vitajte na našej webovej stránke.", loginBtn: "Prihlásiť sa", loginTab: "Prihlásiť sa", user: "Profil", logout: "Odhlásiť sa" }
};

let content = fs.readFileSync('src/i18n.ts', 'utf8');

// Find the end of the translations object
const marker = '  }\n};';
if (content.includes(marker)) {
    let newTranslations = '';
    for (const [lang, trans] of Object.entries(userTranslations)) {
        newTranslations += `,\n  "${lang}": {\n`;
        const lines = [];
        for (const [k, v] of Object.entries(trans)) {
            lines.push(`    ${k}: ${JSON.stringify(v)}`);
        }
        newTranslations += lines.join(',\n') + '\n  }';
    }
    
    content = content.replace(marker, `  }${newTranslations}\n};`);
    fs.writeFileSync('src/i18n.ts', content);
    console.log('Successfully updated i18n.ts');
} else {
    console.log('Could not find insertion marker');
}
