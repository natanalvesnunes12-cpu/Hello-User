import React, { useState, useEffect, useRef } from 'react';
import { 
  Wrench, 
  Calculator, 
  Repeat, 
  Palette, 
  KeyRound, 
  FileJson, 
  Timer as TimerIcon, 
  Type, 
  Binary, 
  Copy, 
  Check, 
  Play, 
  Pause, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

interface ToolsLabViewProps {
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

type ToolTab = 
  | 'calc' 
  | 'converter' 
  | 'colors' 
  | 'password' 
  | 'json' 
  | 'stopwatch' 
  | 'text' 
  | 'dev';

export function ToolsLabView({ showToast, t }: ToolsLabViewProps) {
  const [activeTab, setActiveTab] = useState<ToolTab>('calc');

  // --- CALCULATOR STATE ---
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcPrev, setCalcPrev] = useState<number | null>(null);
  const [calcOp, setCalcOp] = useState<string | null>(null);
  const [calcResetOnNext, setCalcResetOnNext] = useState(false);

  const handleCalcDigit = (digit: string) => {
    if (calcDisplay === '0' || calcResetOnNext) {
      setCalcDisplay(digit);
      setCalcResetOnNext(false);
    } else {
      setCalcDisplay(calcDisplay + digit);
    }
  };

  const handleCalcOp = (op: string) => {
    const current = parseFloat(calcDisplay);
    if (calcPrev === null) {
      setCalcPrev(current);
    } else if (calcOp) {
      const result = computeCalc(calcPrev, current, calcOp);
      setCalcPrev(result);
      setCalcDisplay(String(result));
    }
    setCalcOp(op);
    setCalcResetOnNext(true);
  };

  const computeCalc = (a: number, b: number, op: string) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleCalcEquals = () => {
    if (calcPrev === null || !calcOp) return;
    const current = parseFloat(calcDisplay);
    const result = computeCalc(calcPrev, current, calcOp);
    setCalcDisplay(String(result));
    setCalcPrev(null);
    setCalcOp(null);
    setCalcResetOnNext(true);
  };

  const handleCalcClear = () => {
    setCalcDisplay('0');
    setCalcPrev(null);
    setCalcOp(null);
    setCalcResetOnNext(false);
  };

  // --- UNIT CONVERTER STATE ---
  const [unitType, setUnitType] = useState<'length' | 'bytes' | 'temp'>('bytes');
  const [unitValue, setUnitValue] = useState<number>(1024);
  const [unitFrom, setUnitFrom] = useState('MB');
  const [unitTo, setUnitTo] = useState('GB');

  const convertUnits = () => {
    if (unitType === 'bytes') {
      const multipliers: Record<string, number> = {
        'B': 1,
        'KB': 1024,
        'MB': 1024 * 1024,
        'GB': 1024 * 1024 * 1024,
        'TB': 1024 * 1024 * 1024 * 1024
      };
      const bytes = unitValue * (multipliers[unitFrom] || 1);
      const res = bytes / (multipliers[unitTo] || 1);
      return res.toLocaleString('pt-BR', { maximumFractionDigits: 4 });
    }
    if (unitType === 'length') {
      const multipliers: Record<string, number> = {
        'mm': 0.001,
        'cm': 0.01,
        'm': 1,
        'km': 1000,
        'in': 0.0254,
        'ft': 0.3048
      };
      const meters = unitValue * (multipliers[unitFrom] || 1);
      const res = meters / (multipliers[unitTo] || 1);
      return res.toLocaleString('pt-BR', { maximumFractionDigits: 4 });
    }
    if (unitType === 'temp') {
      let celsius = unitValue;
      if (unitFrom === '°F') celsius = (unitValue - 32) * (5 / 9);
      if (unitFrom === 'K') celsius = unitValue - 273.15;

      let target = celsius;
      if (unitTo === '°F') target = celsius * (9 / 5) + 32;
      if (unitTo === 'K') target = celsius + 273.15;
      return target.toFixed(2);
    }
    return '0';
  };

  // --- PASSWORD GENERATOR STATE ---
  const [passLength, setPassLength] = useState(16);
  const [passUppercase, setPassUppercase] = useState(true);
  const [passNumbers, setPassNumbers] = useState(true);
  const [passSymbols, setPassSymbols] = useState(true);
  const [generatedPass, setGeneratedPass] = useState('');

  const generatePassword = () => {
    let chars = 'abcdefghijklmnopqrstuvwxyz';
    if (passUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (passNumbers) chars += '0123456789';
    if (passSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let result = '';
    for (let i = 0; i < passLength; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedPass(result);
  };

  useEffect(() => {
    generatePassword();
  }, [passLength, passUppercase, passNumbers, passSymbols]);

  // --- COLOR GENERATOR STATE ---
  const [hexColor, setHexColor] = useState('#6366f1');
  const [colorPalette, setColorPalette] = useState<string[]>([
    '#0f172a', '#312e81', '#4f46e5', '#818cf8', '#e0e7ff'
  ]);

  const generateRandomPalette = () => {
    const letters = '0123456789ABCDEF';
    const newPal: string[] = [];
    for (let p = 0; p < 5; p++) {
      let c = '#';
      for (let i = 0; i < 6; i++) {
        c += letters[Math.floor(Math.random() * 16)];
      }
      newPal.push(c);
    }
    setColorPalette(newPal);
  };

  // --- JSON FORMATTER STATE ---
  const [jsonInput, setJsonInput] = useState('{"name":"Ola Visitante","version":2.0,"features":["codes","projects","notes"]}');
  const [jsonOutput, setJsonOutput] = useState('');
  const [jsonError, setJsonError] = useState('');

  const formatJson = (minify = false) => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonOutput(minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2));
      setJsonError('');
      showToast(minify ? 'JSON minificado!' : 'JSON formatado com sucesso!', 'success');
    } catch (err: any) {
      setJsonError(err.message || 'JSON inválido');
      showToast('Erro ao analisar JSON', 'error');
    }
  };

  // --- STOPWATCH / TIMER STATE ---
  const [stopwatchSeconds, setStopwatchSeconds] = useState(0);
  const [isStopwatchRunning, setIsStopwatchRunning] = useState(false);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isStopwatchRunning) {
      timerRef.current = setInterval(() => {
        setStopwatchSeconds(s => s + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isStopwatchRunning]);

  const formatTime = (total: number) => {
    const hrs = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // --- TEXT CONVERTER & STATS STATE ---
  const [textInput, setTextInput] = useState('A tecnologia move o mundo para frente com simplicidade e elegância.');

  const textWordCount = textInput.trim() ? textInput.trim().split(/\s+/).length : 0;
  const textCharCount = textInput.length;
  const textNoSpaces = textInput.replace(/\s/g, '').length;
  const textLines = textInput.split('\n').length;

  const copyToClipboard = (content: string, label = 'Copiado!') => {
    navigator.clipboard.writeText(content);
    showToast(label, 'success');
  };

  // --- DEV TOOLS (BASE64 & URL) ---
  const [devInput, setDevInput] = useState('Central Digital Olá Visitante');
  const [devOutput, setDevOutput] = useState('');

  const handleBase64Encode = () => {
    try {
      setDevOutput(btoa(unescape(encodeURIComponent(devInput))));
      showToast('Codificado em Base64', 'success');
    } catch {
      showToast('Falha ao codificar em Base64', 'error');
    }
  };

  const handleBase64Decode = () => {
    try {
      setDevOutput(decodeURIComponent(escape(atob(devInput))));
      showToast('Decodificado de Base64', 'success');
    } catch {
      showToast('String Base64 inválida', 'error');
    }
  };

  const handleUrlEncode = () => {
    setDevOutput(encodeURIComponent(devInput));
    showToast('Codificado em URL', 'success');
  };

  const handleUrlDecode = () => {
    try {
      setDevOutput(decodeURIComponent(devInput));
      showToast('Decodificado de URL', 'success');
    } catch {
      showToast('URL inválida', 'error');
    }
  };

  const tabs: { id: ToolTab; label: string; icon: any }[] = [
    { id: 'calc', label: 'Calculadora', icon: Calculator },
    { id: 'converter', label: 'Conversor', icon: Repeat },
    { id: 'colors', label: 'Paletas & Cores', icon: Palette },
    { id: 'password', label: 'Gerador de Senha', icon: KeyRound },
    { id: 'json', label: 'Formatador JSON', icon: FileJson },
    { id: 'stopwatch', label: 'Cronômetro', icon: TimerIcon },
    { id: 'text', label: 'Texto & Contagem', icon: Type },
    { id: 'dev', label: 'Dev / Base64', icon: Binary },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <Wrench className="text-cyan-400" size={28} />
          <span>{t('toolsTitle')}</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          {t('toolsSubtitle')}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/[0.08]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.35)] font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TOOL 1: CALCULATOR */}
      {activeTab === 'calc' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xs mx-auto p-6 rounded-3xl bg-zinc-900 border border-white/10 shadow-2xl space-y-4">
          <div className="p-4 rounded-2xl bg-black/60 border border-white/5 text-right font-mono">
            <div className="text-xs text-zinc-500 h-4">{calcPrev !== null ? `${calcPrev} ${calcOp || ''}` : ''}</div>
            <div className="text-3xl font-extrabold text-white overflow-x-auto truncate">{calcDisplay}</div>
          </div>

          <div className="grid grid-cols-4 gap-2 text-sm font-bold font-mono">
            <button onClick={handleCalcClear} className="col-span-2 p-3 rounded-xl bg-red-500/20 text-red-300 hover:bg-red-500/30">C</button>
            <button onClick={() => handleCalcOp('÷')} className="p-3 rounded-xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30">÷</button>
            <button onClick={() => handleCalcOp('×')} className="p-3 rounded-xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30">×</button>

            {['7', '8', '9'].map(d => (
              <button key={d} onClick={() => handleCalcDigit(d)} className="p-3 rounded-xl bg-white/5 text-zinc-200 hover:bg-white/10">{d}</button>
            ))}
            <button onClick={() => handleCalcOp('-')} className="p-3 rounded-xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30">-</button>

            {['4', '5', '6'].map(d => (
              <button key={d} onClick={() => handleCalcDigit(d)} className="p-3 rounded-xl bg-white/5 text-zinc-200 hover:bg-white/10">{d}</button>
            ))}
            <button onClick={() => handleCalcOp('+')} className="p-3 rounded-xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30">+</button>

            {['1', '2', '3'].map(d => (
              <button key={d} onClick={() => handleCalcDigit(d)} className="p-3 rounded-xl bg-white/5 text-zinc-200 hover:bg-white/10">{d}</button>
            ))}
            <button onClick={handleCalcEquals} className="row-span-2 p-3 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 font-extrabold flex items-center justify-center">=</button>

            <button onClick={() => handleCalcDigit('0')} className="col-span-2 p-3 rounded-xl bg-white/5 text-zinc-200 hover:bg-white/10">0</button>
            <button onClick={() => handleCalcDigit('.')} className="p-3 rounded-xl bg-white/5 text-zinc-200 hover:bg-white/10">.</button>
          </div>
        </motion.div>
      )}

      {/* TOOL 2: UNIT CONVERTER */}
      {activeTab === 'converter' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto p-6 rounded-3xl bg-zinc-900 border border-white/10 shadow-2xl space-y-5">
          <div className="flex gap-2 border-b border-white/10 pb-3">
            {[
              { id: 'bytes', label: 'Dados (Bytes)' },
              { id: 'length', label: 'Comprimento' },
              { id: 'temp', label: 'Temperatura' }
            ].map(u => (
              <button
                key={u.id}
                onClick={() => {
                  setUnitType(u.id as any);
                  if (u.id === 'bytes') { setUnitFrom('MB'); setUnitTo('GB'); setUnitValue(1024); }
                  if (u.id === 'length') { setUnitFrom('m'); setUnitTo('cm'); setUnitValue(1); }
                  if (u.id === 'temp') { setUnitFrom('°C'); setUnitTo('°F'); setUnitValue(25); }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  unitType === u.id ? 'bg-cyan-500 text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">De:</label>
              <input
                type="number"
                value={unitValue}
                onChange={(e) => setUnitValue(parseFloat(e.target.value) || 0)}
                className="w-full h-11 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white font-mono text-sm outline-none mb-2"
              />
              <select
                value={unitFrom}
                onChange={(e) => setUnitFrom(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-zinc-200 text-sm outline-none"
              >
                {unitType === 'bytes' && ['B', 'KB', 'MB', 'GB', 'TB'].map(b => <option key={b} value={b}>{b}</option>)}
                {unitType === 'length' && ['mm', 'cm', 'm', 'km', 'in', 'ft'].map(l => <option key={l} value={l}>{l}</option>)}
                {unitType === 'temp' && ['°C', '°F', 'K'].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Para:</label>
              <div className="w-full h-11 px-3 rounded-xl bg-black/40 border border-white/10 text-cyan-300 font-mono text-base font-bold flex items-center mb-2 overflow-x-auto">
                {convertUnits()}
              </div>
              <select
                value={unitTo}
                onChange={(e) => setUnitTo(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-zinc-200 text-sm outline-none"
              >
                {unitType === 'bytes' && ['B', 'KB', 'MB', 'GB', 'TB'].map(b => <option key={b} value={b}>{b}</option>)}
                {unitType === 'length' && ['mm', 'cm', 'm', 'km', 'in', 'ft'].map(l => <option key={l} value={l}>{l}</option>)}
                {unitType === 'temp' && ['°C', '°F', 'K'].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
        </motion.div>
      )}

      {/* TOOL 3: COLOR PALETTE */}
      {activeTab === 'colors' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto p-6 rounded-3xl bg-zinc-900 border border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Palette size={18} className="text-cyan-400" />
              <span>Gerador de Paleta Harmônica</span>
            </h3>
            <button
              onClick={generateRandomPalette}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all shadow-[0_0_12px_rgba(6,182,212,0.3)] cursor-pointer"
            >
              Gerar Nova Paleta ✨
            </button>
          </div>

          <div className="grid grid-cols-5 h-36 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
            {colorPalette.map((col, idx) => (
              <button
                key={idx}
                onClick={() => copyToClipboard(col, `Cor ${col} copiada!`)}
                style={{ backgroundColor: col }}
                className="h-full flex flex-col justify-end p-3 transition-transform hover:scale-105 group relative text-center"
              >
                <div className="bg-black/70 backdrop-blur-sm rounded-lg p-1.5 opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-mono text-white font-bold">
                  {col}
                </div>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-black/40 border border-white/5">
            <label className="text-xs font-semibold text-zinc-400">Seletor de cor individual:</label>
            <input
              type="color"
              value={hexColor}
              onChange={(e) => setHexColor(e.target.value)}
              className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
            />
            <span className="font-mono text-sm font-bold text-white">{hexColor.toUpperCase()}</span>
            <button
              onClick={() => copyToClipboard(hexColor.toUpperCase(), 'Cor copiada!')}
              className="ml-auto px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-zinc-200 font-semibold flex items-center gap-1.5"
            >
              <Copy size={13} />
              <span>Copiar HEX</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* TOOL 4: PASSWORD GENERATOR */}
      {activeTab === 'password' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto p-6 rounded-3xl bg-zinc-900 border border-white/10 shadow-2xl space-y-5">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-black/50 border border-white/10">
            <span className="font-mono text-lg font-bold text-emerald-400 tracking-wider break-all">
              {generatedPass}
            </span>
            <button
              onClick={() => copyToClipboard(generatedPass, 'Senha copiada!')}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 ml-2"
              title="Copiar senha"
            >
              <Copy size={16} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-zinc-400 mb-2">
                <span>Comprimento:</span>
                <span className="text-white font-mono">{passLength} caracteres</span>
              </div>
              <input
                type="range"
                min={8}
                max={48}
                value={passLength}
                onChange={(e) => setPassLength(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-2 text-xs font-semibold text-zinc-300">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={passUppercase}
                  onChange={(e) => setPassUppercase(e.target.checked)}
                  className="rounded accent-cyan-400"
                />
                <span>Letras Maiúsculas (A-Z)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={passNumbers}
                  onChange={(e) => setPassNumbers(e.target.checked)}
                  className="rounded accent-cyan-400"
                />
                <span>Números (0-9)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={passSymbols}
                  onChange={(e) => setPassSymbols(e.target.checked)}
                  className="rounded accent-cyan-400"
                />
                <span>Caracteres Especiais (!@#$...)</span>
              </label>
            </div>

            <button
              onClick={generatePassword}
              className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
            >
              Gerar Outra Senha 🎲
            </button>
          </div>
        </motion.div>
      )}

      {/* TOOL 5: JSON FORMATTER */}
      {activeTab === 'json' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => formatJson(false)}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold cursor-pointer"
            >
              Formatar / Embelezar
            </button>
            <button
              onClick={() => formatJson(true)}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
            >
              Minificar
            </button>
            {jsonOutput && (
              <button
                onClick={() => copyToClipboard(jsonOutput, 'JSON copiado!')}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer ml-auto"
              >
                <Copy size={14} />
                <span>Copiar Saída</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1">Entrada JSON:</label>
              <textarea
                rows={12}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                className="w-full p-3 rounded-2xl bg-zinc-900 border border-white/10 text-zinc-200 font-mono text-xs outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1">Saída Formatada:</label>
              <textarea
                readOnly
                rows={12}
                value={jsonError ? `Erro: ${jsonError}` : jsonOutput}
                className={`w-full p-3 rounded-2xl bg-black/60 border ${
                  jsonError ? 'border-red-500/50 text-red-300' : 'border-white/10 text-emerald-300'
                } font-mono text-xs outline-none`}
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* TOOL 6: STOPWATCH */}
      {activeTab === 'stopwatch' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-sm mx-auto p-8 rounded-3xl bg-zinc-900 border border-white/10 shadow-2xl text-center space-y-6">
          <div className="text-5xl font-black font-mono text-white tracking-widest py-4">
            {formatTime(stopwatchSeconds)}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setIsStopwatchRunning(!isStopwatchRunning)}
              className={`p-4 rounded-2xl font-bold flex items-center justify-center transition-all cursor-pointer ${
                isStopwatchRunning 
                  ? 'bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]'
              }`}
            >
              {isStopwatchRunning ? <Pause size={22} /> : <Play size={22} />}
            </button>

            <button
              onClick={() => { setIsStopwatchRunning(false); setStopwatchSeconds(0); }}
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-zinc-200 transition-colors cursor-pointer"
              title="Resetar"
            >
              <RotateCcw size={22} />
            </button>
          </div>
        </motion.div>
      )}

      {/* TOOL 7: TEXT CONVERTER & STATS */}
      {activeTab === 'text' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-center">
              <div className="text-xl font-bold text-white">{textWordCount}</div>
              <div className="text-xs text-zinc-400">Palavras</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-center">
              <div className="text-xl font-bold text-white">{textCharCount}</div>
              <div className="text-xs text-zinc-400">Caracteres</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-center">
              <div className="text-xl font-bold text-white">{textNoSpaces}</div>
              <div className="text-xs text-zinc-400">Sem espaços</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-center">
              <div className="text-xl font-bold text-white">{textLines}</div>
              <div className="text-xs text-zinc-400">Linhas</div>
            </div>
          </div>

          <textarea
            rows={6}
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Digite ou cole seu texto aqui..."
            className="w-full p-4 rounded-2xl bg-zinc-900 border border-white/10 text-zinc-100 text-sm outline-none focus:border-cyan-500"
          />

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTextInput(textInput.toUpperCase())}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-zinc-200"
            >
              MAIÚSCULO
            </button>
            <button
              onClick={() => setTextInput(textInput.toLowerCase())}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-zinc-200"
            >
              minúsculo
            </button>
            <button
              onClick={() => setTextInput(textInput.replace(/\b\w/g, l => l.toUpperCase()))}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-zinc-200"
            >
              Capitalizado
            </button>
            <button
              onClick={() => setTextInput(textInput.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''))}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-zinc-200"
            >
              slug-case
            </button>
            <button
              onClick={() => copyToClipboard(textInput, 'Texto copiado!')}
              className="ml-auto px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold flex items-center gap-1.5"
            >
              <Copy size={13} />
              <span>Copiar</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* TOOL 8: DEV TOOLS (BASE64 & URL) */}
      {activeTab === 'dev' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1">Entrada:</label>
            <textarea
              rows={4}
              value={devInput}
              onChange={(e) => setDevInput(e.target.value)}
              className="w-full p-3 rounded-2xl bg-zinc-900 border border-white/10 text-zinc-200 font-mono text-xs outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={handleBase64Encode} className="px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs">
              Base64 Encode
            </button>
            <button onClick={handleBase64Decode} className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs">
              Base64 Decode
            </button>
            <button onClick={handleUrlEncode} className="px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs">
              URL Encode
            </button>
            <button onClick={handleUrlDecode} className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs">
              URL Decode
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-zinc-400">Resultado:</label>
              {devOutput && (
                <button
                  onClick={() => copyToClipboard(devOutput, 'Resultado copiado!')}
                  className="text-xs text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <Copy size={12} /> Copiar
                </button>
              )}
            </div>
            <textarea
              readOnly
              rows={4}
              value={devOutput}
              className="w-full p-3 rounded-2xl bg-black/60 border border-white/10 text-emerald-300 font-mono text-xs outline-none"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
