import { AppCode, AppProject, AppGame, AppGalleryItem, AppLink, AppStudy, AppIdea, AppNote, AppFile } from '../types';

export const defaultCodes: AppCode[] = [
  {
    id: 'code-1',
    name: 'matrix_rain.html',
    language: 'HTML',
    description: 'Efeito clássico de chuva digital em Canvas HTML5.',
    tags: ['canvas', 'creative-coding', 'retro'],
    favorite: true,
    date: '2026-09-11',
    code: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { margin: 0; background: #000; overflow: hidden; }
    canvas { display: block; }
  </style>
</head>
<body>
  <canvas id="c"></canvas>
  <script>
    const c = document.getElementById("c");
    const ctx = c.getContext("2d");
    c.height = window.innerHeight;
    c.width = window.innerWidth;
    const chars = "0123456789ABCDEF@#$%&*+-/<>~";
    const fontSize = 14;
    const columns = c.width / fontSize;
    const drops = [];
    for (let x = 0; x < columns; x++) drops[x] = 1;

    function draw() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#00ff66";
      ctx.font = fontSize + "px monospace";
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > c.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }
    setInterval(draw, 33);
  </script>
</body>
</html>`
  },
  {
    id: 'code-2',
    name: 'cyber_button.css',
    language: 'CSS',
    description: 'Estilo de botão cyberpunk com borda neon e gradiente sutil.',
    tags: ['ui', 'buttons', 'cyberpunk', 'glass'],
    favorite: false,
    date: '2026-09-10',
    code: `.cyber-btn {
  position: relative;
  padding: 14px 28px;
  color: #fff;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.5px;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  backdrop-filter: blur(10px);
}

.cyber-btn:hover {
  transform: translateY(-2px);
  border-color: #6c5ce7;
  box-shadow: 0 0 25px rgba(108, 92, 231, 0.35);
  background: rgba(108, 92, 231, 0.15);
}`
  },
  {
    id: 'code-3',
    name: 'quick_sort.js',
    language: 'JavaScript',
    description: 'Implementação limpa e performática do algoritmo QuickSort.',
    tags: ['algorithms', 'sorting', 'performance'],
    favorite: true,
    date: '2026-09-08',
    code: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  return [...quickSort(left), ...middle, ...quickSort(right)];
}

// Teste
const list = [64, 34, 25, 12, 22, 11, 90];
console.log('Ordenado:', quickSort(list));`
  }
];

export const defaultProjects: AppProject[] = [
  {
    id: 'proj-1',
    name: 'Olá Visitante 2.0',
    description: 'Central pessoal digital moderna para organizar códigos, notas, projetos, arquivos e ferramentas.',
    category: 'Web App',
    status: 'Em andamento',
    date: '2026-09-11',
    links: [
      { title: 'Deploy', url: 'https://olavisitante.netlify.app' }
    ],
    favorite: true
  },
  {
    id: 'proj-2',
    name: 'Pixel Engine Indie',
    description: 'Mini engine em WebGL / Canvas para criação ágil de protótipos de jogos 2D.',
    category: 'GameDev',
    status: 'Ideia',
    date: '2026-09-05',
    links: [],
    favorite: false
  },
  {
    id: 'proj-3',
    name: 'Design System Lumina',
    description: 'Biblioteca de componentes minimalistas em React e Tailwind com paleta monocromática.',
    category: 'Design & UI',
    status: 'Concluído',
    date: '2026-08-20',
    links: [],
    favorite: true
  }
];

export const defaultGames: AppGame[] = [
  {
    id: 'game-1',
    name: 'Neon Odyssey',
    description: 'Runner de ficção científica com estética retro-futurista e trilha sonora synthwave.',
    engine: 'Godot 4',
    genre: 'Arcade / Sci-Fi',
    status: 'Em desenvolvimento',
    favorite: true,
    date: '2026-09-02'
  },
  {
    id: 'game-2',
    name: 'Chronos Labyrinth',
    description: 'Quebra-cabeças temporal onde o jogador coopera com seus próprios clones do passado.',
    engine: 'Web / Canvas',
    genre: 'Puzzle',
    status: 'Ideia',
    favorite: false,
    date: '2026-08-15'
  }
];

export const defaultGallery: AppGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Minimalist Horizon',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    category: 'Wallpapers',
    favorite: true,
    date: '2026-09-01'
  },
  {
    id: 'gal-2',
    title: 'Cyberpunk Metropolis',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    category: 'Wallpapers',
    favorite: false,
    date: '2026-08-28'
  },
  {
    id: 'gal-3',
    title: 'Abstract Dark Geometry',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    category: 'Capas',
    favorite: true,
    date: '2026-08-19'
  }
];

export const defaultLinks: AppLink[] = [
  {
    id: 'link-1',
    name: 'GitHub',
    url: 'https://github.com',
    description: 'Plataforma para hospedagem de código e colaboração com Git.',
    category: 'Ferramentas',
    favorite: true,
    date: '2026-09-11'
  },
  {
    id: 'link-2',
    name: 'MDN Web Docs',
    url: 'https://developer.mozilla.org',
    description: 'Referência completa e confiável de padrões web para desenvolvedores.',
    category: 'Referências',
    favorite: true,
    date: '2026-09-10'
  },
  {
    id: 'link-3',
    name: 'Tailwind CSS Docs',
    url: 'https://tailwindcss.com',
    description: 'Documentação oficial das utilidades modernas de CSS.',
    category: 'Ferramentas',
    favorite: false,
    date: '2026-09-05'
  }
];

export const defaultStudies: AppStudy[] = [
  {
    id: 'study-1',
    subject: 'Estruturas de Dados',
    topic: 'Árvores Binárias de Busca e Grafos',
    type: 'Matéria',
    content: 'Revisar algoritmos de busca em profundidade (DFS) e busca em largura (BFS). Análise de complexidade assintótica O(V + E).',
    date: '2026-09-09',
    favorite: true
  },
  {
    id: 'study-2',
    subject: 'Engenharia de Software',
    topic: 'Padrões de Arquitetura Limpa e SOLID',
    type: 'Anotação',
    content: 'Princípio de Responsabilidade Única (SRP) e Inversão de Dependência (DIP) aplicados a APIs REST e microsserviços.',
    date: '2026-09-04',
    favorite: false
  }
];

export const defaultIdeas: AppIdea[] = [
  {
    id: 'idea-1',
    title: 'Extensão de Foco e Produtividade',
    description: 'Plugin de navegador minimalista que agrupa abas por contexto de projeto e silencia notificações.',
    category: 'Apps',
    priority: 'Alta',
    status: 'Em análise',
    favorite: true,
    date: '2026-09-10'
  },
  {
    id: 'idea-2',
    title: 'Gerador de Paletas Acessíveis via IA',
    description: 'Ferramenta que analisa contrastes WCAG AAA e sugere combinações refinadas para interfaces escuras.',
    category: 'IA',
    priority: 'Média',
    status: 'Nova',
    favorite: false,
    date: '2026-09-07'
  }
];

export const defaultNotes: AppNote[] = [
  {
    id: 1,
    title: 'Guia de Boas-Vindas da Central 🚀',
    content: 'Esta é a sua nova central digital pessoal.\n\nAqui você pode:\n• Guardar e rodar códigos em tempo real (HTML/CSS/JS)\n• Organizar projetos e ideias com status e prioridades\n• Salvar notas e links importantes\n• Usar as ferramentas do laboratório (calculadora, formatador JSON, cronômetro, etc.)\n• Personalizar seu perfil e tema visual.',
    category: 'pessoal',
    pinned: true,
    favorite: true,
    trash: false,
    date: '2026-09-11'
  }
];
