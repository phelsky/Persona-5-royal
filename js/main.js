// Lógica Principal - Website Persona 5 Royal

// 0. Fallbacks de Imagens Dinâmicas (SVG Estilizados)
function getSvgFallback(src) {
  if (!src) return '';
  const configs = {
    char_joker: { bg: '#dc0000', text: 'JOKER', svg: '<polygon points="50,20 80,45 65,80 35,80 20,45" fill="none" stroke="white" stroke-width="4"/><circle cx="38" cy="45" r="5" fill="white"/><circle cx="62" cy="45" r="5" fill="white"/>' },
    char_skull: { bg: '#ffd700', text: 'SKULL', svg: '<path d="M30,30 C30,10 70,10 70,30 C70,45 60,60 50,75 C40,60 30,45 30,30 Z" fill="none" stroke="black" stroke-width="4"/><circle cx="42" cy="35" r="6" fill="black"/><circle cx="58" cy="35" r="6" fill="black"/>' },
    char_panther: { bg: '#ff3366', text: 'PANTHER', svg: '<path d="M20,25 L35,60 L50,75 L65,60 L80,25 L60,40 L40,40 Z" fill="none" stroke="white" stroke-width="4"/>' },
    char_fox: { bg: '#00bfff', text: 'FOX', svg: '<polygon points="50,15 80,40 50,85 20,40" fill="none" stroke="white" stroke-width="4"/><circle cx="40" cy="40" r="4" fill="white"/><circle cx="60" cy="40" r="4" fill="white"/>' },
    char_queen: { bg: '#4b0082', text: 'QUEEN', svg: '<rect x="20" y="35" width="60" height="20" rx="5" fill="none" stroke="white" stroke-width="4"/><line x1="20" y1="45" x2="80" y2="45" stroke="white" stroke-width="2"/>' },
    char_oracle: { bg: '#32cd32', text: 'ORACLE', svg: '<circle cx="35" cy="45" r="12" fill="none" stroke="white" stroke-width="3"/><circle cx="65" cy="45" r="12" fill="none" stroke="white" stroke-width="3"/><line x1="47" y1="45" x2="53" y2="45" stroke="white" stroke-width="3"/>' },
    char_noir: { bg: '#ffb6c1', text: 'NOIR', svg: '<path d="M20,40 C20,20 80,20 80,40 L70,60 L30,60 Z" fill="none" stroke="white" stroke-width="3"/>' },
    char_violet: { bg: '#ee82ee', text: 'VIOLET', svg: '<path d="M30,30 Q50,70 70,30 Q50,15 30,30" fill="none" stroke="white" stroke-width="3"/>' },
    
    persona_arsene: { bg: '#dc0000', text: 'ARSENE', svg: '<path d="M15,50 C30,10 70,10 85,50 L50,80 Z" fill="none" stroke="white" stroke-width="3"/>' },
    persona_robinhood: { bg: '#3b5998', text: 'ROBIN HOOD', svg: '<polygon points="50,10 90,50 50,90 10,50" fill="none" stroke="white" stroke-width="3"/>' },
    persona_loki: { bg: '#5d0f85', text: 'LOKI', svg: '<rect x="25" y="25" width="50" height="50" fill="none" stroke="white" stroke-width="4" transform="rotate(45 50 50)"/>' },
    persona_jackfrost: { bg: '#add8e6', text: 'JACK FROST', svg: '<circle cx="50" cy="50" r="25" fill="none" stroke="white" stroke-width="4"/><path d="M35,40 L45,40 M55,40 L65,40 M40,60 Q50,75 60,60" stroke="white" stroke-width="3" fill="none"/>' },
    persona_alice: { bg: '#111111', text: 'ALICE', svg: '<circle cx="50" cy="50" r="20" fill="none" stroke="#dc0000" stroke-width="3"/>' },
    persona_yoshitsune: { bg: '#8b0000', text: 'YOSHITSUNE', svg: '<polygon points="50,20 80,70 20,70" fill="none" stroke="white" stroke-width="3"/>' },
    
    hero_banner: { bg: '#111111', text: 'TAKE YOUR HEART', svg: '<path d="M12,50 C24,20 76,20 88,50 C76,80 24,80 12,50 Z" fill="#dc0000"/><text x="50" y="55" font-family="Impact" font-size="8" fill="white" text-anchor="middle">PHANTOM THIEVES</text>' }
  };

  const parts = src.split('/');
  const filename = parts[parts.length - 1];
  const cleanSrc = filename.split('.')[0];
  
  let key = cleanSrc;
  if (cleanSrc.endsWith('_result')) {
    key = 'char_' + cleanSrc.replace('_result', '');
  }
  if (cleanSrc.startsWith('gal_')) {
    key = 'hero_banner';
  }

  const conf = configs[key] || { bg: '#111111', text: 'PHANTOM THIEF', svg: '<polygon points="50,15 85,50 50,85 15,50" fill="none" stroke="#dc0000" stroke-width="4"/>' };
  
  const textColor = 'white';
  const strokeColor = conf.bg === '#ffd700' ? 'black' : 'white';
  const blockColor = conf.bg === '#ffd700' ? 'black' : '#dc0000';

  const svgString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
    <rect width="100" height="100" fill="${conf.bg}"/>
    <g stroke="${strokeColor}" stroke-opacity="0.15" stroke-width="1">
      <line x1="0" y1="20" x2="100" y2="20"/>
      <line x1="0" y1="40" x2="100" y2="40"/>
      <line x1="0" y1="60" x2="100" y2="60"/>
      <line x1="0" y1="80" x2="100" y2="80"/>
      <line x1="20" y1="0" x2="20" y2="100"/>
      <line x1="40" y1="0" x2="40" y2="100"/>
      <line x1="60" y1="0" x2="60" y2="100"/>
      <line x1="80" y1="0" x2="80" y2="100"/>
    </g>
    <g transform="translate(0, -5)">
      ${conf.svg}
    </g>
    <rect x="5" y="72" width="90" height="20" fill="${blockColor}" transform="rotate(-3 50 82)"/>
    <text x="50" y="86" font-family="Oswald, Impact, sans-serif" font-size="10" fill="${textColor}" font-weight="bold" text-anchor="middle" transform="rotate(-3 50 82)">${conf.text}</text>
  </svg>`;
  
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svgString);
}

// Escutar erro global de imagens e aplicar o fallback
document.addEventListener("error", function(e) {
  if (e.target.tagName === "IMG") {
    const originalSrc = e.target.getAttribute("src");
    const fallback = getSvgFallback(originalSrc);
    if (fallback && e.target.src !== fallback) {
      e.target.src = fallback;
    }
  }
}, true);

// 1. Efeitos Sonoros Sintéticos (Web Audio API)
const SoundManager = {
  enabled: true,
  ctx: null,

  init() {
    // Inicializar o contexto de áudio após a primeira interação do usuário
    const initAudio = () => {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      document.removeEventListener("click", initAudio);
      document.removeEventListener("keydown", initAudio);
    };
    document.addEventListener("click", initAudio);
    document.addEventListener("keydown", initAudio);
  },

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  },

  playHover() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.05);
      
      gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch (e) {
      console.log("Erro de Áudio:", e);
    }
  },

  playClick() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.1);
      
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) {
      console.log(e);
    }
  },

  playSelect() {
    if (!this.enabled || !this.ctx) return;
    try {
      // Som estilo corte de espada rápido
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(100, this.ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.15);
      
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(1000, this.ctx.currentTime + 0.15);
      
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
      
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc1.start();
      osc2.start();
      osc1.stop(this.ctx.currentTime + 0.18);
      osc2.stop(this.ctx.currentTime + 0.18);
    } catch (e) {
      console.log(e);
    }
  },

  playRankUp() {
    if (!this.enabled || !this.ctx) return;
    try {
      // Beep ascendente icônico de subida de Rank
      const now = this.ctx.currentTime;
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Acorde de C maior
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        
        gain.gain.setValueAtTime(0.05, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.15);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.18);
      });
    } catch (e) {
      console.log(e);
    }
  },

  playAoa() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      
      // 1. Som de corte (White Noise Sweep)
      const bufferSize = this.ctx.sampleRate * 0.3; // 0.3 segundos
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1000, now);
      filter.frequency.exponentialRampToValueAtTime(4000, now + 0.25);
      
      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.15, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);
      
      // 2. Impacto grave do All-Out Attack
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(90, now + 0.2);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.7);
      
      gain.gain.setValueAtTime(0.25, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + 0.2);
      osc.stop(now + 0.8);
    } catch (e) {
      console.log(e);
    }
  }
};

// 2. Renderização de Partículas no Canvas de Fundo (Estrelas Flutuantes)
const CanvasBackground = {
  canvas: null,
  ctx: null,
  stars: [],
  animationId: null,

  init() {
    this.canvas = document.getElementById("bg-canvas");
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.resizeCanvas();
    window.addEventListener("resize", () => this.resizeCanvas());

    // Gerar estrelas iniciais
    for (let i = 0; i < 40; i++) {
      this.stars.push(this.createStar(true));
    }

    this.animate();
  },

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  },

  createStar(randomY = false) {
    const isRed = Math.random() > 0.4;
    return {
      x: Math.random() * this.canvas.width,
      y: randomY ? Math.random() * this.canvas.height : this.canvas.height + 20,
      size: Math.random() * 8 + 4,
      speed: Math.random() * 1.5 + 0.5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      color: isRed ? "#dc0000" : "#ffffff",
      opacity: Math.random() * 0.5 + 0.3
    };
  },

  drawStar(cx, cy, spikes, outerRadius, innerRadius, color, opacity) {
    const ctx = this.ctx;
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = color;
    ctx.fill();
    ctx.restore();
  },

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Adicionar um fundo vermelho/preto leve de acordo com o tema
    const isDark = document.documentElement.getAttribute("data-theme") !== "light";
    this.ctx.fillStyle = isDark ? "rgba(5, 5, 5, 0.95)" : "rgba(232, 232, 232, 0.95)";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Desenhar estrelas
    this.stars.forEach((star, idx) => {
      star.y -= star.speed;
      star.rotation += star.rotationSpeed;
      
      // Desenhar estrela de 5 pontas
      this.drawStar(
        star.x,
        star.y,
        5,
        star.size,
        star.size / 2,
        star.color,
        star.opacity
      );

      // Resetar estrela se passar do topo da tela
      if (star.y < -20) {
        this.stars[idx] = this.createStar(false);
      }
    });

    this.animationId = requestAnimationFrame(() => this.animate());
  }
};



// 4. Lógica de Inicialização e SPA
document.addEventListener("DOMContentLoaded", () => {
  // Inicializações
  SoundManager.init();
  CanvasBackground.init();

  // Custom Cursor Seguindo Mouse
  const cursor = document.querySelector(".custom-cursor");
  const cursorTrail = document.querySelector(".custom-cursor-trail");
  
  if (cursor && cursorTrail) {
    document.addEventListener("mousemove", (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      
      // Delay suave para a cauda do cursor
      setTimeout(() => {
        cursorTrail.style.left = `${e.clientX}px`;
        cursorTrail.style.top = `${e.clientY}px`;
      }, 50);
    });

    // Hover em elementos clicáveis
    const interactives = document.querySelectorAll("a, button, [role='button'], .thief-btn, .tab-btn, .option-btn, .calling-card-badge");
    interactives.forEach(el => {
      el.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
        SoundManager.playHover();
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
      });
      el.addEventListener("click", () => {
        SoundManager.playSelect();
      });
    });
  }

  // Efeito "Take Your Heart" Intro Screen
  const introScreen = document.getElementById("intro-screen");
  const startBtn = document.getElementById("start-btn");
  if (startBtn && introScreen) {
    startBtn.addEventListener("click", () => {
      SoundManager.playSelect();
      introScreen.classList.add("hide");
    });
  }

  // Gerenciador de SPA (Roteamento de Seções)
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".content-section");
  const loadingScreen = document.getElementById("loading-screen");
  const sidebar = document.querySelector(".sidebar");

  function navigateToSection(targetId) {
    if (!targetId) return;
    
    // Ativar tela de Now Loading
    if (loadingScreen) {
      loadingScreen.classList.add("active");
    }

    setTimeout(() => {
      // Esconder todas as seções
      sections.forEach(sec => sec.style.display = "none");
      
      // Mostrar seção de destino
      const targetSec = document.getElementById(targetId);
      if (targetSec) {
        targetSec.style.display = "block";
      }

      // Atualizar menu ativo
      navLinks.forEach(link => {
        const parent = link.parentElement;
        if (link.getAttribute("data-section") === targetId) {
          parent.classList.add("active");
        } else {
          parent.classList.remove("active");
        }
      });

      // Fechar menu mobile se ativo
      if (sidebar) {
        sidebar.classList.remove("active");
      }

      // Remover tela de Now Loading
      if (loadingScreen) {
        loadingScreen.classList.remove("active");
      }

      // Rolar para o topo suavemente
      window.scrollTo({ top: 0, behavior: 'instant' });

    }, 500); // Aguardar tempo da animação do loading
  }

  // Binds de links de navegação
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetSection = link.getAttribute("data-section");
      navigateToSection(targetSection);
    });
  });

  // Mostrar Página Inicial por padrão e esconder outras
  sections.forEach(sec => {
    if (sec.id === "home") {
      sec.style.display = "block";
    } else {
      sec.style.display = "none";
    }
  });

  // Toggle de Menu Lateral Mobile
  const menuToggle = document.getElementById("menu-toggle");
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("active");
    });
  }

  // Controladores do Painel Lateral
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const sfxToggleBtn = document.getElementById("sfx-toggle-btn");

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = currentTheme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", newTheme);
      
      themeToggleBtn.querySelector("span").textContent = newTheme === "light" ? "ESCURECER" : "CLAREAR";
      SoundManager.playSelect();
    });
  }

  if (sfxToggleBtn) {
    sfxToggleBtn.addEventListener("click", () => {
      const isSoundEnabled = SoundManager.toggle();
      sfxToggleBtn.querySelector("span").textContent = isSoundEnabled ? "SFX: LIGADO" : "SFX: DESLIGADO";
      if (isSoundEnabled) {
        SoundManager.playSelect();
      }
    });
  }

  // 5. Inicialização e Interatividade dos Phantom Thieves
  const thiefMenuContainer = document.getElementById("thief-menu-list");
  if (thiefMenuContainer) {
    thiefMenuContainer.innerHTML = "";
    
    P5R_DATA.characters.forEach((thief, idx) => {
      const btn = document.createElement("button");
      btn.className = `thief-btn ${idx === 0 ? 'active' : ''}`;
      btn.setAttribute("data-thief-id", thief.id);
      btn.innerHTML = `<span>${thief.name}</span><span class="codename">${thief.codename}</span>`;
      
      btn.addEventListener("mouseenter", () => {
        SoundManager.playHover();
      });

      btn.addEventListener("click", () => {
        document.querySelectorAll(".thief-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderThiefDetails(thief);
      });

      thiefMenuContainer.appendChild(btn);
    });

    // Renderizar o primeiro personagem por padrão
    if (P5R_DATA.characters.length > 0) {
      renderThiefDetails(P5R_DATA.characters[0]);
    }
  }

  function renderThiefDetails(thief) {
    const nameEl = document.getElementById("thief-name-display");
    const codenameEl = document.getElementById("thief-codename-display");
    const roleEl = document.getElementById("thief-role-display");
    const personalityEl = document.getElementById("thief-personality-display");
    const historyEl = document.getElementById("thief-history-display");
    const triviaListEl = document.getElementById("thief-trivia-list");
    const artImgEl = document.getElementById("thief-art-img");
    const wildcardContainer = document.getElementById("joker-wildcard-container");

    if (nameEl) nameEl.textContent = thief.name;
    if (codenameEl) codenameEl.textContent = thief.codename;
    if (roleEl) roleEl.textContent = thief.role;
    if (personalityEl) personalityEl.textContent = thief.personality;
    if (historyEl) historyEl.textContent = thief.history;

    if (triviaListEl) {
      triviaListEl.innerHTML = "";
      thief.trivia.forEach(t => {
        const li = document.createElement("li");
        li.textContent = t;
        triviaListEl.appendChild(li);
      });
    }

    if (artImgEl) {
      artImgEl.src = `assets/images/char_${thief.id}.png`;
      artImgEl.alt = thief.name;
    }

    // Configurar Personas do Personagem
    renderPersonaTabs(thief);

    // Se for Joker, renderiza o container Wild Card. Senão, esconde
    if (wildcardContainer) {
      if (thief.id === "joker") {
        wildcardContainer.style.display = "block";
        const descEl = document.getElementById("wildcard-desc");
        const galleryEl = document.getElementById("wildcard-gallery-list");
        
        if (descEl) descEl.textContent = thief.wildCard.description;
        if (galleryEl) {
          galleryEl.innerHTML = "";
          thief.wildCard.famousPersonas.forEach(p => {
            const div = document.createElement("div");
            div.className = "wildcard-item";
            div.innerHTML = `
              <img src="${p.image}" alt="${p.name}">
              <h5>${p.name}</h5>
              <p>${p.description}</p>
            `;
            galleryEl.appendChild(div);
          });
        }
      } else {
        wildcardContainer.style.display = "none";
      }
    }
  }

  function renderPersonaTabs(thief) {
    const baseTabBtn = document.getElementById("persona-base-btn");
    const evolvedTabBtn = document.getElementById("persona-evolved-btn");
    const basePanel = document.getElementById("persona-base-panel");
    const evolvedPanel = document.getElementById("persona-evolved-panel");

    if (!baseTabBtn || !evolvedTabBtn || !basePanel || !evolvedPanel) return;

    // Resetar abas
    baseTabBtn.classList.add("active");
    evolvedTabBtn.classList.remove("active");
    basePanel.classList.add("active");
    evolvedPanel.classList.remove("active");

    // Preencher dados Persona Base
    document.getElementById("p-base-name").textContent = thief.personas.base.name;
    document.getElementById("p-base-origin").textContent = thief.personas.base.origin;
    document.getElementById("p-base-element").textContent = thief.personas.base.element;
    document.getElementById("p-base-trivia").textContent = thief.personas.base.trivia;

    // Preencher dados Persona Evoluída
    document.getElementById("p-evolved-name").textContent = thief.personas.evolved.name;
    document.getElementById("p-evolved-origin").textContent = thief.personas.evolved.origin;
    document.getElementById("p-evolved-element").textContent = thief.personas.evolved.element;
    document.getElementById("p-evolved-trivia").textContent = thief.personas.evolved.trivia;

    // Ações de clique nas abas
    baseTabBtn.onclick = () => {
      SoundManager.playClick();
      baseTabBtn.classList.add("active");
      evolvedTabBtn.classList.remove("active");
      basePanel.classList.add("active");
      evolvedPanel.classList.remove("active");
    };

    evolvedTabBtn.onclick = () => {
      SoundManager.playClick();
      evolvedTabBtn.classList.add("active");
      baseTabBtn.classList.remove("active");
      evolvedPanel.classList.add("active");
      basePanel.classList.remove("active");
    };
  }

  // 6. Configuração Especial Goro Akechi
  const robinBtn = document.getElementById("akechi-robin-btn");
  const lokiBtn = document.getElementById("akechi-loki-btn");
  const akechiDetails = document.querySelector(".akechi-details");

  function toggleAkechiPersona(mode) {
    if (!robinBtn || !lokiBtn || !akechiDetails) return;

    const nameEl = document.getElementById("akechi-p-name");
    const originEl = document.getElementById("akechi-p-origin");
    const elementEl = document.getElementById("akechi-p-element");
    const triviaEl = document.getElementById("akechi-p-trivia");
    const imgEl = document.getElementById("akechi-p-img");

    const pData = P5R_DATA.akechi.personas;

    if (mode === "robin") {
      robinBtn.classList.add("active");
      lokiBtn.classList.remove("active");
      
      akechiDetails.classList.add("robin-active");
      akechiDetails.classList.remove("loki-active");

      nameEl.textContent = pData.robinHood.name;
      originEl.textContent = pData.robinHood.origin;
      elementEl.textContent = pData.robinHood.element;
      triviaEl.textContent = pData.robinHood.trivia;
      imgEl.src = pData.robinHood.image;
      imgEl.alt = pData.robinHood.name;
    } else {
      lokiBtn.classList.add("active");
      robinBtn.classList.remove("active");
      
      akechiDetails.classList.add("loki-active");
      akechiDetails.classList.remove("robin-active");

      nameEl.textContent = pData.loki.name;
      originEl.textContent = pData.loki.origin;
      elementEl.textContent = pData.loki.element;
      triviaEl.textContent = pData.loki.trivia;
      imgEl.src = pData.loki.image;
      imgEl.alt = pData.loki.name;
    }
  }

  if (robinBtn && lokiBtn) {
    robinBtn.addEventListener("click", () => {
      SoundManager.playSelect();
      toggleAkechiPersona("robin");
    });
    lokiBtn.addEventListener("click", () => {
      SoundManager.playSelect();
      toggleAkechiPersona("loki");
    });
    // Inicializar no modo Robin Hood por padrão
    toggleAkechiPersona("robin");
  }

  // 7. Renderização das Personas Gerais
  const personasGrid = document.getElementById("personas-grid-list");
  if (personasGrid) {
    personasGrid.innerHTML = "";
    // Vamos coletar as Personas base de todos os membros do grupo e colocar no grid
    P5R_DATA.characters.forEach(thief => {
      const p = thief.personas.base;
      const card = document.createElement("div");
      card.className = "persona-card";
      card.innerHTML = `
        <div class="persona-card-content">
          <span class="persona-badge">${thief.codename}</span>
          <h4>${p.name}</h4>
          <p><strong>Origem:</strong> ${p.origin}</p>
          <p style="margin-top:5px;"><strong>Elemento:</strong> ${p.element}</p>
          <p style="margin-top:5px; font-size:0.85rem; color: var(--text-secondary);">${p.trivia}</p>
        </div>
      `;
      personasGrid.appendChild(card);
    });

    // Adicionar Robin Hood do Akechi no grid
    const rob = P5R_DATA.akechi.personas.robinHood;
    const robCard = document.createElement("div");
    robCard.className = "persona-card";
    robCard.innerHTML = `
      <div class="persona-card-content">
        <span class="persona-badge">Crow</span>
        <h4>${rob.name}</h4>
        <p><strong>Origem:</strong> ${rob.origin}</p>
        <p style="margin-top:5px;"><strong>Elemento:</strong> ${rob.element}</p>
        <p style="margin-top:5px; font-size:0.85rem; color: var(--text-secondary);">${rob.trivia}</p>
      </div>
    `;
    personasGrid.appendChild(robCard);
  }

  // 8. Renderização da Timeline
  const timelineList = document.getElementById("timeline-list");
  if (timelineList) {
    timelineList.innerHTML = "";
    P5R_DATA.timeline.forEach(event => {
      const node = document.createElement("div");
      node.className = "timeline-node";
      
      const splitDate = event.date.split(" "); // "09 de Abril" -> "09" e "Abril" (ou similar)
      const day = splitDate[0] || "10";
      const month = splitDate[2] ? splitDate[2].substring(0,3).toUpperCase() : "MÊS";
      
      node.innerHTML = `
        <div class="timeline-date-badge">
          <div>${day}</div>
          <div style="font-size:0.75rem;">${month}</div>
        </div>
        <div class="timeline-content">
          <h4>${event.title}</h4>
          <p>${event.description}</p>
          <span class="timeline-tag">${event.tag}</span>
        </div>
      `;
      timelineList.appendChild(node);
    });
  }



  // 10. Dashboard de Confidants
  const confidantsList = document.getElementById("confidants-list");
  if (confidantsList) {
    confidantsList.innerHTML = "";
    const listConf = [
      { arcana: "Fool", name: "Igor", rank: 10 },
      { arcana: "Magician", name: "Morgana", rank: 10 },
      { arcana: "Priestess", name: "Makoto", rank: 7 },
      { arcana: "Empress", name: "Haru", rank: 5 },
      { arcana: "Emperor", name: "Yusuke", rank: 8 },
      { arcana: "Hierophant", name: "Sojiro", rank: 9 },
      { arcana: "Lovers", name: "Ann", rank: 9 },
      { arcana: "Chariot", name: "Ryuji", rank: 10 },
      { arcana: "Hermit", name: "Futaba", rank: 6 },
      { arcana: "Faith", name: "Kasumi", rank: 5 },
      { arcana: "Justice", name: "Akechi", rank: 8 },
      { arcana: "Councillor", name: "Maruki", rank: 9 }
    ];

    listConf.forEach(conf => {
      const card = document.createElement("div");
      card.className = "confidant-card";
      
      const dotsHTML = Array.from({ length: 10 }, (_, idx) => 
        `<div class="progress-dot ${idx < conf.rank ? 'active' : ''}"></div>`
      ).join("");

      card.innerHTML = `
        <div class="confidant-arcana">${conf.arcana}</div>
        <div class="confidant-name">${conf.name}</div>
        <div class="confidant-rank-display">Rank ${conf.rank === 10 ? 'MAX' : conf.rank}</div>
        <div class="confidant-progress-dots">${dotsHTML}</div>
      `;

      // Clicar no confidant sobe o nível (Rank Up!)
      card.addEventListener("click", () => {
        if (conf.rank < 10) {
          conf.rank++;
          SoundManager.playRankUp();
          
          card.querySelector(".confidant-rank-display").textContent = `Rank ${conf.rank === 10 ? 'MAX' : conf.rank}`;
          
          const dots = card.querySelectorAll(".progress-dot");
          dots.forEach((dot, idx) => {
            if (idx < conf.rank) {
              dot.classList.add("active");
            } else {
              dot.classList.remove("active");
            }
          });
        } else {
          // Já está no Max, tocar som de clique simples
          SoundManager.playClick();
        }
      });

      confidantsList.appendChild(card);
    });
  }

  // 11. Inicializar Quiz
  QuizManager.init();

});
