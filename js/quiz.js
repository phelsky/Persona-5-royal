// Lógica do Quiz de Personalidade de Persona 5 Royal

const QuizManager = {
  currentQuestionIdx: 0,
  userAnswers: {}, // Armazena os pontos acumulados por personagem

  init() {
    this.resetQuiz();
    this.renderQuestion();
    
    // Vincular botão de reiniciar
    const restartBtn = document.getElementById("restart-quiz-btn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        // Tocar som de clique
        if (typeof SoundManager !== "undefined") SoundManager.playClick();
        this.resetQuiz();
        this.renderQuestion();
        
        // Rolagem suave de volta para o topo do quiz
        document.getElementById("quiz").scrollIntoView({ behavior: 'smooth' });
      });
    }
  },

  resetQuiz() {
    this.currentQuestionIdx = 0;
    this.userAnswers = {
      joker: 0,
      skull: 0,
      panther: 0,
      fox: 0,
      queen: 0,
      oracle: 0,
      noir: 0,
      violet: 0
    };
    
    // Esconder tela de resultado e mostrar quiz-container
    const quizContent = document.getElementById("quiz-content");
    const quizResult = document.getElementById("quiz-result");
    if (quizContent) quizContent.style.display = "block";
    if (quizResult) quizResult.style.display = "none";
  },

  renderQuestion() {
    const questions = P5R_DATA.quiz.questions;
    if (this.currentQuestionIdx >= questions.length) {
      this.showResult();
      return;
    }

    const currentQ = questions[this.currentQuestionIdx];
    
    // Atualizar contador de pergunta
    const counterEl = document.getElementById("quiz-counter");
    if (counterEl) {
      counterEl.textContent = `PERGUNTA ${this.currentQuestionIdx + 1} DE ${questions.length}`;
    }

    // Atualizar texto da pergunta
    const questionTextEl = document.getElementById("quiz-question-text");
    if (questionTextEl) {
      questionTextEl.textContent = currentQ.question;
    }

    // Renderizar as opções
    const optionsListEl = document.getElementById("quiz-options");
    if (optionsListEl) {
      optionsListEl.innerHTML = "";
      
      currentQ.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span>${opt.text}</span>`;
        
        // Hover SFX
        btn.addEventListener("mouseenter", () => {
          if (typeof SoundManager !== "undefined") SoundManager.playHover();
        });

        // Click handler
        btn.addEventListener("click", () => {
          if (typeof SoundManager !== "undefined") SoundManager.playSelect();
          this.handleAnswer(opt.points);
        });

        optionsListEl.appendChild(btn);
      });
    }
  },

  handleAnswer(points) {
    // Somar pontos aos respectivos personagens
    for (const charId in points) {
      if (this.userAnswers.hasOwnProperty(charId)) {
        this.userAnswers[charId] += points[charId];
      }
    }

    // Ir para próxima pergunta
    this.currentQuestionIdx++;
    this.renderQuestion();
  },

  showResult() {
    // Determinar o vencedor (maior pontuação)
    let winningCharId = "joker";
    let maxScore = -1;

    for (const charId in this.userAnswers) {
      if (this.userAnswers[charId] > maxScore) {
        maxScore = this.userAnswers[charId];
        winningCharId = charId;
      }
    }

    const resultData = P5R_DATA.quiz.results[winningCharId];
    if (!resultData) return;

    // Calcular compatibilidade em %
    // Máximo teórico para uma única categoria é a soma dos maiores pontos por questão
    // Vamos gerar uma porcentagem de compatibilidade estilizada entre 75% e 99% baseada nos pontos
    const basePercent = 75;
    const extraPercent = Math.min(24, Math.round((maxScore / 12) * 24));
    const finalPercent = basePercent + extraPercent;

    // Acionar a animação "All-Out Attack" (AOA)
    const aoaScreen = document.getElementById("aoa-screen");
    const aoaText = document.getElementById("aoa-slash-text");
    
    if (aoaScreen) {
      // Definir texto do ataque
      if (aoaText) {
        aoaText.textContent = "ALL-OUT ATTACK!";
      }
      aoaScreen.classList.add("active");
      
      // Tocar som de transição dramático
      if (typeof SoundManager !== "undefined") SoundManager.playAoa();

      // Esconder a tela de AOA e exibir o resultado após 1.5 segundos
      setTimeout(() => {
        aoaScreen.classList.remove("active");
        
        // Esconder container de perguntas e mostrar o de resultados
        const quizContent = document.getElementById("quiz-content");
        const quizResult = document.getElementById("quiz-result");
        if (quizContent) quizContent.style.display = "none";
        if (quizResult) quizResult.style.display = "block";

        // Preencher informações do resultado
        const nameEl = document.getElementById("result-character-name");
        const catchphraseEl = document.getElementById("result-catchphrase");
        const personaEl = document.getElementById("result-persona");
        const compatibilityEl = document.getElementById("result-compatibility");
        const descEl = document.getElementById("result-desc");
        const artEl = document.getElementById("result-art");

        if (nameEl) nameEl.textContent = resultData.name;
        if (catchphraseEl) catchphraseEl.textContent = `"${resultData.catchphrase}"`;
        if (personaEl) personaEl.textContent = `Persona: ${resultData.persona}`;
        if (compatibilityEl) compatibilityEl.textContent = `Compatibilidade: ${finalPercent}%`;
        if (descEl) descEl.textContent = resultData.description;
        
        if (artEl) {
          // O source da imagem será o correspondente do personagem.
          // Se as imagens ainda não existem no disco, colocaremos um placeholder estilizado em CSS ou gerado.
          // Por enquanto, faremos o bind e geraremos as imagens de acordo com o plano
          artEl.src = resultData.image;
          artEl.alt = resultData.name;
        }

      }, 1500);
    }
  }
};
