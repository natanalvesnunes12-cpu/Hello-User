import React from 'react';
import { motion } from 'motion/react';

interface PresentationScreenProps {
  onStart: () => void;
}

export function PresentationScreen({ onStart }: PresentationScreenProps) {
  const scrollToFeatures = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('recursos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 overflow-y-auto overflow-x-hidden text-white bg-[#0b0b12] z-[100] font-sans"
    >
      <nav className="fixed top-0 left-0 right-0 h-[75px] flex items-center justify-between px-[6%] bg-[#0b0b12]/80 border-b border-white/[0.05] backdrop-blur-[20px] z-[100]">
        <div className="text-[20px] font-bold tracking-tight text-white flex items-center gap-2">
          <span className="text-[24px]">📁</span> Meu Arquivo
        </div>
        <button
          onClick={onStart}
          className="px-[18px] py-[10px] rounded-[10px] bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] text-white font-bold cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(124,58,237,0.4)] border-none"
        >
          Entrar
        </button>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex justify-center items-center text-center p-[40px_20px] pt-[100px]" style={{
        background: 'radial-gradient(circle at top, #30206b 0%, #0b0b12 45%)'
      }}>
        <div className="max-w-[900px]">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-[80px] h-[80px] mx-auto mb-[25px] flex items-center justify-center rounded-[22px] text-[38px] bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] shadow-[0_0_40px_rgba(124,58,237,0.5)]"
          >
            📁
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[clamp(40px,7vw,72px)] font-[800] mb-[20px] bg-gradient-to-r from-white to-[#a78bfa] text-transparent bg-clip-text leading-tight"
          >
            Seu Arquivo.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[20px] leading-[1.7] text-[#b8b8c7] mb-[45px] max-w-[700px] mx-auto"
          >
            Um espaço completo para organizar, armazenar e criar
            seus conteúdos de forma simples, rápida e eficiente.
          </motion.p>
          <motion.a 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            href="#recursos" 
            onClick={scrollToFeatures}
            className="inline-block px-[32px] py-[16px] rounded-[12px] bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] text-white font-bold text-[17px] no-underline transition-all duration-300 shadow-[0_10px_30px_rgba(124,58,237,0.3)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(124,58,237,0.5)] cursor-pointer"
          >
            Conhecer a plataforma
          </motion.a>
        </div>
      </section>

      {/* RECURSOS */}
      <section className="py-[100px] px-[20px] bg-[#0f0f18]" id="recursos">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-center text-[30px] sm:text-[38px] font-bold mb-[60px]">
            Tudo em um só lugar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px]">
            {[
              { icon: '📁', title: 'Arquivos', desc: 'Armazene e organize seus arquivos de maneira simples e prática.' },
              { icon: '🖼️', title: 'Imagens', desc: 'Envie, visualize e organize suas imagens dentro da plataforma.' },
              { icon: '📝', title: 'Textos', desc: 'Crie e organize documentos e textos diretamente no seu espaço.' },
              { icon: '📌', title: 'Notas', desc: 'Crie notas rápidas para guardar ideias, lembretes e informações importantes.' },
              { icon: '🔍', title: 'Organização', desc: 'Encontre rapidamente seus conteúdos através de uma organização intuitiva.' },
              { icon: '☁️', title: 'Acesso', desc: 'Tenha seus conteúdos disponíveis sempre que precisar.' }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="p-[30px] bg-white/[0.04] border border-white/[0.08] rounded-[20px] transition-all duration-300 hover:-translate-y-2 hover:border-[#7c3aed] hover:bg-[#7c3aed]/[0.08] hover:shadow-[0_10px_40px_rgba(124,58,237,0.15)] group"
              >
                <div className="text-[38px] mb-[20px] group-hover:scale-110 transition-transform duration-300 origin-left">{item.icon}</div>
                <h3 className="text-[21px] font-bold mb-[12px]">{item.title}</h3>
                <p className="text-[#9f9fad] leading-[1.6]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="py-[100px] px-[20px] text-center bg-[#0b0b12]">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-[30px] sm:text-[40px] font-bold mb-[25px]">
            Feito para facilitar sua vida
          </h2>
          <p className="text-[#aaaab8] text-[18px] leading-[1.8]">
            Nosso objetivo é oferecer uma plataforma prática
            e intuitiva para que você possa manter tudo o que
            é importante em um único lugar.
            <br/><br/>
            Seja para estudos, trabalho, projetos pessoais
            ou simplesmente para organizar suas ideias,
            você pode criar, armazenar e gerenciar seus
            conteúdos de maneira rápida e eficiente.
          </p>
        </div>
      </section>

      {/* FINAL */}
      <section className="py-[100px] px-[20px] text-center" style={{
        background: 'radial-gradient(circle at center, #25164d, #0b0b12 65%)'
      }}>
        <h2 className="text-[30px] sm:text-[42px] font-bold mb-[20px]">
          Organize. Crie. Armazene.
        </h2>
        <p className="text-[#aaaab8] mb-[35px] text-[18px]">
          Tudo o que você precisa em uma única plataforma.
        </p>
        <button 
          onClick={onStart}
          className="inline-block px-[32px] py-[16px] rounded-[12px] bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] text-white font-bold text-[17px] border-none cursor-pointer transition-all duration-300 shadow-[0_10px_30px_rgba(124,58,237,0.3)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(124,58,237,0.5)]"
        >
          Começar agora
        </button>
      </section>

      {/* FOOTER */}
      <footer className="p-[30px] text-center text-[#666675] bg-[#08080d] border-t border-[#181822]">
        &copy; 2026 Meu Arquivo &mdash; Todos os direitos reservados.
      </footer>
    </motion.div>
  );
}
