import React from 'react';
import { motion } from 'motion/react';
import DitherEffect2 from './DitherEffect';

interface PresentationScreenProps {
  onStart: () => void;
}

export function PresentationScreen({ onStart }: PresentationScreenProps) {
  const scrollToFeatures = () => {
    document.getElementById('recursos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 overflow-y-auto overflow-x-hidden text-white z-[100]"
    >
      <div className="fixed inset-0 z-[-2]">
        <DitherEffect2 background="#030303" color="#1a1a1a" speed={20} size={25} />
      </div>
      <div className="fixed inset-0 z-[-1]" style={{
        background: `radial-gradient(circle at 50% 0%, rgba(255,255,255,.07), transparent 45%), radial-gradient(circle at 0% 100%, rgba(255,255,255,.04), transparent 40%), linear-gradient(135deg, rgba(0,0,0,0.8), rgba(7,7,7,0.7), rgba(21,21,21,0.9))`
      }} />
      <div className="fixed w-[400px] h-[400px] rounded-full bg-white blur-[180px] opacity-[0.035] pointer-events-none top-[-200px] left-[-150px] z-[-1]" />
      <div className="fixed w-[400px] h-[400px] rounded-full bg-white blur-[180px] opacity-[0.035] pointer-events-none bottom-[-200px] right-[-200px] z-[-1]" />

      <nav className="fixed top-0 left-0 right-0 h-[75px] flex items-center justify-between px-[6%] bg-black/55 border-b border-white/[0.06] backdrop-blur-[20px] z-[100]">
        <div className="text-[20px] font-[800] tracking-[-0.7px]">
          Hello<span className="text-[#777]">, User</span>
        </div>
        <button
          onClick={onStart}
          className="px-[17px] py-[10px] rounded-[10px] border border-white/[0.12] bg-white/[0.05] text-[#ddd] cursor-pointer transition-all duration-250 hover:bg-white hover:text-black"
        >
          Entrar
        </button>
      </nav>

      <section className="min-h-screen flex items-center justify-center text-center pt-[100px] px-[20px] pb-[50px]">
        <div className="w-[850px] max-w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-block px-[14px] py-[8px] mb-[22px] border border-white/[0.1] rounded-[30px] text-[#999] bg-white/[0.035] text-[12px]"
          >
            ✦ Seu espaço digital pessoal
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[clamp(55px,10vw,110px)] leading-[0.95] font-[900] tracking-[-6px] bg-gradient-to-b from-white via-[#aaa] to-[#555] text-transparent bg-clip-text"
          >
            Hello, User
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: "easeOut", delay: 0.1 }}
            className="my-[25px] mx-auto text-[clamp(20px,3vw,28px)] font-[600] text-[#ddd]"
          >
            Seu espaço. Seus arquivos. Seu mundo.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: "easeOut", delay: 0.2 }}
            className="max-w-[600px] mx-auto mb-[35px] text-[#777] text-[15px] leading-[1.7]"
          >
            Um lugar simples e organizado para guardar seus arquivos, imagens, documentos, textos, informações e tudo aquilo que é importante para você.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-[12px] max-w-[300px] sm:max-w-none mx-auto"
          >
            <button
              onClick={onStart}
              className="px-[25px] py-[14px] border-none rounded-[12px] bg-white text-black text-[14px] font-[700] cursor-pointer transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,255,255,0.12)] w-full sm:w-auto"
            >
              Começar agora &rarr;
            </button>
            <button
              onClick={scrollToFeatures}
              className="px-[25px] py-[14px] border border-white/[0.12] rounded-[12px] bg-white/[0.04] text-[#ddd] text-[14px] cursor-pointer transition-all duration-250 hover:bg-white/[0.09] hover:border-white/[0.25] w-full sm:w-auto"
            >
              Conhecer o site
            </button>
          </motion.div>
        </div>
      </section>

      <section id="recursos" className="max-w-[950px] mx-auto mt-[30px] px-[20px] pb-[70px] grid grid-cols-1 sm:grid-cols-3 gap-[15px]">
        <div className="p-[25px] text-left border border-white/[0.07] rounded-[18px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] transition-all duration-300 hover:-translate-y-[7px] hover:border-white/[0.18]">
          <div className="text-[27px] mb-[17px]">📁</div>
          <h3 className="text-[15px] mb-[8px] font-bold text-white">Seus arquivos</h3>
          <p className="text-[#666] text-[12px] leading-[1.6]">Guarde imagens, documentos, vídeos e outros arquivos em um só lugar.</p>
        </div>

        <div className="p-[25px] text-left border border-white/[0.07] rounded-[18px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] transition-all duration-300 hover:-translate-y-[7px] hover:border-white/[0.18]">
          <div className="text-[27px] mb-[17px]">🔒</div>
          <h3 className="text-[15px] mb-[8px] font-bold text-white">Privacidade</h3>
          <p className="text-[#666] text-[12px] leading-[1.6]">Proteja seus dados e arquivos importantes com recursos de segurança.</p>
        </div>

        <div className="p-[25px] text-left border border-white/[0.07] rounded-[18px] bg-gradient-to-br from-white/[0.06] to-white/[0.015] transition-all duration-300 hover:-translate-y-[7px] hover:border-white/[0.18]">
          <div className="text-[27px] mb-[17px]">📝</div>
          <h3 className="text-[15px] mb-[8px] font-bold text-white">Suas informações</h3>
          <p className="text-[#666] text-[12px] leading-[1.6]">Crie notas, escreva informações e organize suas ideias.</p>
        </div>
      </section>

      <footer className="p-[25px] text-center border-t border-white/[0.06] text-[#555] text-[12px]">
        Hello, User &copy; 2026
      </footer>
    </motion.div>
  );
}
