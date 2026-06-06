const campaigns = [
      {
        id: "feminina",
        title: "Reprodução Feminina",
        icon: "🌸",
        description: "Do GnRH à ocitocina: a jornada hormonal feminina.",
        educational: "Você revisou a sequência hormonal que conecta hipotálamo, hipófise, ovário, útero e gestação.",
        sequence: ["GnRH", "FSH", "Crescimento folicular", "Estradiol", "Pico de LH", "Ovulação", "Corpo lúteo", "Progesterona", "Útero", "Gestação", "hCG", "Manutenção da gravidez", "Parto", "Ocitocina"]
      },
      {
        id: "tireoide",
        title: "Tireoide e Metabolismo",
        icon: "⚡",
        description: "TRH, TSH, T3 e T4 regulando energia e calor.",
        educational: "Você revisou como TRH, TSH, T3 e T4 participam do controle metabólico.",
        sequence: ["TRH", "Hipófise", "TSH", "Tireoide", "T3", "T4", "Metabolismo basal", "Produção de energia", "Termogênese", "Consumo de oxigênio", "Homeostase metabólica"]
      },
      {
        id: "estresse",
        title: "Estresse e Sobrevivência",
        icon: "🔥",
        description: "O eixo HHA em modo alerta: CRH, ACTH e cortisol.",
        educational: "Você revisou o eixo hipotálamo-hipófise-adrenal na resposta ao estresse.",
        sequence: ["CRH", "Hipófise", "ACTH", "Adrenal", "Cortisol", "Aumento da glicemia", "Disponibilização de energia", "Resposta ao estresse", "Feedback hormonal"]
      },
      {
        id: "crescimento",
        title: "Crescimento, Energia e Metabolismo",
        icon: "📈",
        description: "GH, IGF-1, insulina e glucagon na mesma missão.",
        educational: "Você revisou crescimento, IGF-1 e controle glicêmico por insulina e glucagon.",
        sequence: ["GHRH", "GH", "Fígado", "IGF-1", "Crescimento ósseo", "Crescimento muscular", "Puberdade", "Pico de crescimento", "Pâncreas", "Insulina", "Hipoglicemiante", "Glucagon", "Hiperglicemiante", "Homeostase glicêmica"]
      },
      {
        id: "masculina",
        title: "Reprodução Masculina",
        icon: "🧬",
        description: "Da ativação hormonal à espermatogênese e fecundação.",
        educational: "Você revisou a sequência hormonal e celular ligada à espermatogênese e fecundação.",
        sequence: ["GnRH", "Hipófise", "LH", "Células de Leydig", "Testosterona", "Desenvolvimento sexual masculino", "FSH", "Células de Sertoli", "Espermatogônias", "Espermatócitos", "Espermátides", "Espermatozoides", "Acrossoma", "Flagelo", "Fecundação"]
      }
    ];

    const noteFrequencies = [261, 293, 329, 349, 392, 440, 493, 523, 587, 659, 698, 784, 880, 987, 1046, 1174];
    const extraDistractors = ["Prolactina", "ADH", "Aldosterona", "Melatonina", "Paratormônio", "Calcitonina", "Relaxina", "Somatostatina", "Cortisol", "TSH", "Insulina"];
    const plausibleDistractors = {
      GnRH: ["TRH", "CRH", "GHRH", "TSH", "ACTH"],
      FSH: ["LH", "TSH", "ACTH", "GH", "Prolactina"],
      "Crescimento folicular": ["Ovulação", "Corpo lúteo", "Crescimento ósseo", "Crescimento muscular"],
      Estradiol: ["Progesterona", "Testosterona", "hCG", "Prolactina"],
      "Pico de LH": ["FSH", "TSH", "ACTH", "Estradiol"],
      "Ovulação": ["Gestação", "Parto", "Corpo lúteo", "Fecundação"],
      "Corpo lúteo": ["Progesterona", "Estradiol", "hCG", "Ovulação"],
      Progesterona: ["Estradiol", "hCG", "Prolactina", "Ocitocina"],
      "Útero": ["Tireoide", "Adrenal", "Pâncreas", "Fígado"],
      "Gestação": ["Ovulação", "Fecundação", "Parto", "Manutenção da gravidez"],
      hCG: ["Progesterona", "Estradiol", "LH", "FSH"],
      "Manutenção da gravidez": ["Gestação", "Parto", "Ovulação", "Homeostase metabólica"],
      Parto: ["Gestação", "Ocitocina", "Fecundação", "Ovulação"],
      Ocitocina: ["Prolactina", "hCG", "Progesterona", "Cortisol"],
      TRH: ["GnRH", "CRH", "GHRH", "TSH"],
      Hipófise: ["Hipotálamo", "Tireoide", "Adrenal", "Pâncreas"],
      TSH: ["FSH", "LH", "ACTH", "TRH"],
      Tireoide: ["Hipófise", "Adrenal", "Pâncreas", "Fígado"],
      T3: ["T4", "TSH", "GH", "Cortisol"],
      T4: ["T3", "TSH", "TRH", "Cortisol"],
      "Metabolismo basal": ["Produção de energia", "Termogênese", "Homeostase metabólica", "Consumo de oxigênio"],
      "Produção de energia": ["Metabolismo basal", "Termogênese", "Disponibilização de energia", "Aumento da glicemia"],
      Termogênese: ["Metabolismo basal", "Consumo de oxigênio", "Produção de energia", "Homeostase metabólica"],
      "Consumo de oxigênio": ["Termogênese", "Metabolismo basal", "Produção de energia", "Homeostase metabólica"],
      "Homeostase metabólica": ["Homeostase glicêmica", "Metabolismo basal", "Termogênese", "Feedback hormonal"],
      CRH: ["GnRH", "TRH", "GHRH", "ACTH"],
      ACTH: ["TSH", "FSH", "LH", "CRH"],
      Adrenal: ["Tireoide", "Hipófise", "Pâncreas", "Fígado"],
      Cortisol: ["Insulina", "Glucagon", "Progesterona", "Testosterona"],
      "Aumento da glicemia": ["Hiperglicemiante", "Hipoglicemiante", "Disponibilização de energia", "Homeostase glicêmica"],
      "Disponibilização de energia": ["Produção de energia", "Aumento da glicemia", "Resposta ao estresse", "Metabolismo basal"],
      "Resposta ao estresse": ["Feedback hormonal", "Disponibilização de energia", "Homeostase metabólica", "Puberdade"],
      "Feedback hormonal": ["Homeostase metabólica", "Resposta ao estresse", "Homeostase glicêmica", "Manutenção da gravidez"],
      GHRH: ["GnRH", "TRH", "CRH", "GH"],
      GH: ["GHRH", "IGF-1", "TSH", "Insulina"],
      Fígado: ["Pâncreas", "Tireoide", "Adrenal", "Hipófise"],
      "IGF-1": ["GH", "Insulina", "Glucagon", "T3"],
      "Crescimento ósseo": ["Crescimento muscular", "Pico de crescimento", "Puberdade", "Crescimento folicular"],
      "Crescimento muscular": ["Crescimento ósseo", "Pico de crescimento", "Puberdade", "Desenvolvimento sexual masculino"],
      Puberdade: ["Pico de crescimento", "Testosterona", "Estradiol", "Desenvolvimento sexual masculino"],
      "Pico de crescimento": ["Puberdade", "Crescimento ósseo", "Crescimento muscular", "Pico de LH"],
      Pâncreas: ["Fígado", "Tireoide", "Adrenal", "Hipófise"],
      Insulina: ["Glucagon", "Cortisol", "GH", "TSH"],
      Hipoglicemiante: ["Hiperglicemiante", "Insulina", "Glucagon", "Homeostase glicêmica"],
      Glucagon: ["Insulina", "Cortisol", "GH", "ACTH"],
      Hiperglicemiante: ["Hipoglicemiante", "Glucagon", "Insulina", "Aumento da glicemia"],
      "Homeostase glicêmica": ["Homeostase metabólica", "Hipoglicemiante", "Hiperglicemiante", "Feedback hormonal"],
      "Células de Leydig": ["Células de Sertoli", "Testosterona", "LH", "FSH"],
      Testosterona: ["Estradiol", "Progesterona", "LH", "FSH"],
      "Desenvolvimento sexual masculino": ["Testosterona", "Puberdade", "Crescimento muscular", "Espermatogônias"],
      "Células de Sertoli": ["Células de Leydig", "FSH", "LH", "Espermatogônias"],
      Espermatogônias: ["Espermatócitos", "Espermátides", "Espermatozoides", "Células de Sertoli"],
      Espermatócitos: ["Espermatogônias", "Espermátides", "Espermatozoides", "Acrossoma"],
      Espermátides: ["Espermatócitos", "Espermatozoides", "Acrossoma", "Flagelo"],
      Espermatozoides: ["Espermátides", "Acrossoma", "Flagelo", "Fecundação"],
      Acrossoma: ["Flagelo", "Espermatozoides", "Fecundação", "Espermátides"],
      Flagelo: ["Acrossoma", "Espermatozoides", "Fecundação", "Espermátides"],
      Fecundação: ["Ovulação", "Gestação", "Acrossoma", "Flagelo"]
    };
    const hormoneIcons = {
      GnRH: "🧠", FSH: "🌱", LH: "⚡", "Pico de LH": "⚡", Estradiol: "🌸", Progesterona: "🛡️", "Útero": "🏠",
      "Gestação": "🤰", hCG: "✨", Parto: "🌟", Ocitocina: "💓", TRH: "🧠", TSH: "🔷", Tireoide: "🦋",
      T3: "🔥", T4: "🔥", CRH: "🚨", ACTH: "📡", Adrenal: "⛰️", Cortisol: "🧪", GHRH: "🧠", GH: "📈",
      "IGF-1": "🦴", "Pâncreas": "🍬", Insulina: "⬇️", Glucagon: "⬆️", Testosterona: "💪", Acrossoma: "🎯", Flagelo: "➿"
    };

    const screens = {
      start: document.getElementById("startScreen"),
      menu: document.getElementById("menuScreen"),
      game: document.getElementById("gameScreen")
    };
    const gameShell = document.getElementById("gameShell");
    const campaignGrid = document.getElementById("campaignGrid");
    const gameTitle = document.getElementById("gameTitle");
    const roundInfo = document.getElementById("roundInfo");
    const progressFill = document.getElementById("progressFill");
    const sequencePanel = document.getElementById("sequencePanel");
    const statusArea = document.getElementById("statusArea");
    const choiceGrid = document.getElementById("choiceGrid");
    const repeatButton = document.getElementById("repeatButton");
    const soundToggle = document.getElementById("soundToggle");
    const messageOverlay = document.getElementById("messageOverlay");
    const messageCard = document.getElementById("messageCard");
    const confetti = document.getElementById("confetti");

    let progress = loadProgress();
    let currentCampaign = null;
    let currentRound = 1;
    let inputIndex = 0;
    let repeatUsed = false;
    let canInput = false;
    let mode = "start";
    let soundEnabled = true;
    let audioContext = null;
    let startedAt = 0;
    let clickCount = 0;
    let activeSequenceToken = 0;
    let focusGuardArmed = false;

    document.getElementById("startButton").addEventListener("click", () => {
      unlockAudio();
      showCampaignMenu();
    });
    document.getElementById("backToStartButton").addEventListener("click", showStartScreen);
    document.getElementById("menuButton").addEventListener("click", showCampaignMenu);
    repeatButton.addEventListener("click", () => {
      if (!currentCampaign || repeatUsed || mode !== "input") return;
      repeatUsed = true;
      playCurrentSequence();
    });
    soundToggle.addEventListener("click", () => {
      unlockAudio();
      soundEnabled = !soundEnabled;
      soundToggle.textContent = soundEnabled ? "🔊" : "🔇";
      soundToggle.title = soundEnabled ? "Som ligado" : "Som desligado";
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) interruptConcentration();
    });
    window.addEventListener("blur", () => {
      setTimeout(() => {
        if (document.hidden || !document.hasFocus()) interruptConcentration();
      }, 80);
    });

    function showStartScreen() {
      currentCampaign = null;
      mode = "start";
      focusGuardArmed = false;
      hideMessage();
      showScreen("start");
    }

    function showCampaignMenu() {
      currentCampaign = null;
      mode = "menu";
      focusGuardArmed = false;
      hideMessage();
      renderCampaigns();
      showScreen("menu");
    }

    function startCampaign(campaignId) {
      unlockAudio();
      currentCampaign = campaigns.find((campaign) => campaign.id === campaignId);
      currentRound = 1;
      inputIndex = 0;
      repeatUsed = false;
      canInput = false;
      clickCount = 0;
      startedAt = Date.now();
      mode = "demo";
      focusGuardArmed = true;
      hideMessage();
      showScreen("game");
      updateHud();
      playCurrentSequence();
    }

    async function playCurrentSequence() {
      if (!currentCampaign) return;
      const token = ++activeSequenceToken;
      mode = "demo";
      canInput = false;
      inputIndex = 0;
      choiceGrid.classList.remove("active");
      choiceGrid.innerHTML = "";
      repeatButton.disabled = true;
      statusArea.textContent = "Observe a sequência hormonal.";
      sequencePanel.innerHTML = '<div class="sequence-idle">Escute o ritmo. Memorize a ordem.</div>';

      const shownItems = currentCampaign.sequence.slice(0, currentRound);
      const delay = Math.max(500, 720 - currentRound * 10);
      await wait(520);

      for (let i = 0; i < shownItems.length; i += 1) {
        if (token !== activeSequenceToken || !currentCampaign) return;
        const item = shownItems[i];
        sequencePanel.innerHTML = `<div class="sequence-now"><span aria-hidden="true">${getIcon(item)}</span> ${escapeHtml(item)}</div>`;
        playTone(getFrequencyForIndex(i), 230, "square");
        await wait(delay);
        sequencePanel.innerHTML = "";
        await wait(130);
      }

      if (token !== activeSequenceToken || !currentCampaign) return;
      startPlayerTurn();
    }

    function startPlayerTurn() {
      mode = "input";
      canInput = true;
      inputIndex = 0;
      repeatButton.disabled = repeatUsed;
      sequencePanel.innerHTML = '<div class="sequence-idle">Sequência ocultada.</div>';
      statusArea.textContent = "Sua vez. Reconstrua a sequência desde o início.";
      renderChoicePosition();
    }

    function renderChoicePosition() {
      if (!canInput || mode !== "input" || !currentCampaign) return;
      const correctAnswer = currentCampaign.sequence[inputIndex];
      const options = generateOptions(correctAnswer, inputIndex);
      const positionPercent = Math.round((inputIndex / currentRound) * 100);
      sequencePanel.innerHTML = `
        <div class="position-meter">
          <div class="position-label">Posição ${inputIndex + 1} de ${currentRound}</div>
          <div class="position-track" aria-label="Progresso da reconstrução">
            <div class="position-fill" style="width: ${positionPercent}%"></div>
          </div>
        </div>
      `;
      statusArea.textContent = "Escolha o elemento correto desta posição.";
      choiceGrid.innerHTML = "";
      choiceGrid.classList.add("active");

      options.forEach((option) => {
        const optionIndex = currentCampaign.sequence.indexOf(option);
        const button = document.createElement("button");
        button.className = "choice-button";
        button.type = "button";
        button.dataset.answer = option;
        button.setAttribute("aria-label", `Posição ${inputIndex + 1}: escolher ${option}`);
        button.innerHTML = `<span class="icon" aria-hidden="true">${getIcon(option)}</span>${escapeHtml(option)}`;
        button.addEventListener("click", () => handleChoiceClick(option, button, optionIndex));
        choiceGrid.appendChild(button);
      });
    }

    function handleChoiceClick(selectedItem, selectedButton, selectedIndex) {
      if (!canInput || mode !== "input" || !currentCampaign) return;
      clickCount += 1;
      const expectedItem = currentCampaign.sequence[inputIndex];
      const buttons = [...choiceGrid.querySelectorAll("button")];
      buttons.forEach((button) => button.disabled = true);
      playTone(getFrequencyForIndex(Math.max(0, selectedIndex)), 180, "square");

      if (selectedItem !== expectedItem) {
        selectedButton.classList.add("wrong");
        const correctButton = buttons.find((button) => button.dataset.answer === expectedItem);
        if (correctButton) correctButton.classList.add("correct");
        failGame("Falha hormonal detectada.", "O sistema endócrino será reiniciado.");
        return;
      }

      selectedButton.classList.add("correct");
      inputIndex += 1;
      statusArea.textContent = `Correto: ${inputIndex} / ${currentRound}`;
      if (inputIndex >= currentRound) {
        completeRound();
        return;
      }
      setTimeout(renderChoicePosition, 420);
    }

    function completeRound() {
      canInput = false;
      mode = "round-success";
      repeatButton.disabled = true;
      choiceGrid.classList.remove("active");
      choiceGrid.innerHTML = "";
      statusArea.textContent = "Comunicação hormonal correta!";
      sequencePanel.innerHTML = '<div class="sequence-idle">Rodada concluída.</div>';
      playSuccessSound();

      setTimeout(() => {
        if (!currentCampaign) return;
        if (currentRound >= currentCampaign.sequence.length) {
          completeCampaign();
          return;
        }
        currentRound += 1;
        repeatUsed = false;
        updateHud();
        playCurrentSequence();
      }, 900);
    }

    function generateOptions(correctAnswer, positionIndex) {
      const sameCampaign = currentCampaign ? currentCampaign.sequence : [];
      const nearby = sameCampaign
        .filter((item, index) => item !== correctAnswer && Math.abs(index - positionIndex) <= 3);
      const allItems = campaigns.flatMap((campaign) => campaign.sequence);
      const preferred = plausibleDistractors[correctAnswer] || [];
      const pool = [...new Set([...preferred, ...nearby, ...allItems, ...extraDistractors])]
        .filter((item) => item && item !== correctAnswer);
      return shuffle([correctAnswer, ...shuffle(pool).slice(0, 3)]);
    }

    function failGame(title, detail) {
      if (!currentCampaign && mode !== "input" && mode !== "demo") return;
      const safeTitle = title || "Falha hormonal detectada.";
      const safeDetail = detail || "O sistema endócrino será reiniciado.";
      mode = "failed";
      canInput = false;
      focusGuardArmed = false;
      activeSequenceToken += 1;
      repeatButton.disabled = true;
      playErrorSound();
      gameShell.classList.add("shake", "danger-flash");
      setTimeout(() => gameShell.classList.remove("shake", "danger-flash"), 620);
      showMessage(`
        <h2 class="error-title">${escapeHtml(safeTitle)}</h2>
        <p>${escapeHtml(safeDetail)}</p>
      `);
      setTimeout(showCampaignMenu, 2600);
    }

    function interruptConcentration() {
      if (!focusGuardArmed || !currentCampaign) return;
      if (!["demo", "input", "round-success"].includes(mode)) return;
      failGame("Concentração interrompida.", "O sistema endócrino perdeu a comunicação hormonal.");
    }

    function completeCampaign() {
      if (!currentCampaign) return;
      mode = "complete";
      canInput = false;
      focusGuardArmed = false;
      activeSequenceToken += 1;
      repeatButton.disabled = true;
      progress[currentCampaign.id] = true;
      saveProgress();
      createConfetti();
      const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      const minutes = Math.floor(elapsed / 60);
      const seconds = String(elapsed % 60).padStart(2, "0");
      showMessage(`
        <h2 class="success-title">🏆 VOCÊ ENDOCRINOU!</h2>
        <div class="stars" aria-hidden="true">★ ★ ★</div>
        <p><strong>${escapeHtml(currentCampaign.title)}</strong></p>
        <p>Campanha concluída com sucesso.</p>
        <div class="stats" aria-label="Estatísticas da campanha">
          <div class="stat"><strong>${currentCampaign.sequence.length}</strong>rodadas</div>
          <div class="stat"><strong>${clickCount}</strong>escolhas</div>
          <div class="stat"><strong>${minutes}:${seconds}</strong>tempo</div>
        </div>
        <p>${escapeHtml(currentCampaign.educational)}</p>
        <button class="primary-button" type="button" onclick="showCampaignMenu()" aria-label="Voltar ao menu">Voltar ao menu</button>
        <button class="small-button" type="button" onclick="startCampaign('${currentCampaign.id}')" aria-label="Jogar novamente">Jogar novamente</button>
      `);
      playVictorySound();
    }

    function renderCampaigns() {
      campaignGrid.innerHTML = "";
      campaigns.forEach((campaign) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = `campaign-card${progress[campaign.id] ? " completed" : ""}`;
        card.setAttribute("aria-label", `Iniciar campanha ${campaign.title}`);
        card.innerHTML = `
          ${progress[campaign.id] ? '<div class="badge" aria-label="Campanha concluída">🏆</div>' : ""}
          <div class="campaign-icon" aria-hidden="true">${campaign.icon}</div>
          <h3>${escapeHtml(campaign.title)}</h3>
          <p>${escapeHtml(campaign.description)}</p>
        `;
        card.addEventListener("click", () => startCampaign(campaign.id));
        campaignGrid.appendChild(card);
      });
    }

    function updateHud() {
      if (!currentCampaign) return;
      const totalRounds = currentCampaign.sequence.length;
      gameTitle.textContent = currentCampaign.title;
      roundInfo.textContent = `Rodada ${currentRound} / ${totalRounds}`;
      progressFill.style.width = `${Math.round(((currentRound - 1) / totalRounds) * 100)}%`;
    }

    function playTone(frequency, duration, type = "sine") {
      if (!soundEnabled) return;
      unlockAudio();
      if (!audioContext) return;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      oscillator.frequency.setValueAtTime(frequency, now);
      oscillator.type = type;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration / 1000);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + duration / 1000 + 0.02);
    }

    function playSuccessSound() {
      playTone(659, 110, "triangle");
      setTimeout(() => playTone(880, 140, "triangle"), 125);
    }

    function playVictorySound() {
      [523, 659, 784, 1046].forEach((frequency, index) => {
        setTimeout(() => playTone(frequency, 150, "triangle"), index * 135);
      });
    }

    function playErrorSound() {
      if (!soundEnabled) return;
      unlockAudio();
      if (!audioContext) return;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(170, now);
      oscillator.frequency.exponentialRampToValueAtTime(68, now + 0.48);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.52);
    }

    function getFrequencyForIndex(index) {
      return noteFrequencies[index % noteFrequencies.length];
    }

    function getIcon(item) {
      return hormoneIcons[item] || "◆";
    }

    function saveProgress() {
      localStorage.setItem("endocrinou-progress", JSON.stringify(progress));
    }

    function loadProgress() {
      try {
        return JSON.parse(localStorage.getItem("endocrinou-progress")) || {};
      } catch (error) {
        return {};
      }
    }

    function showScreen(screenName) {
      Object.values(screens).forEach((screen) => screen.classList.remove("active"));
      screens[screenName].classList.add("active");
    }

    function showMessage(html) {
      messageCard.innerHTML = html;
      messageOverlay.classList.add("active");
    }

    function hideMessage() {
      messageOverlay.classList.remove("active");
      messageCard.innerHTML = "";
      confetti.innerHTML = "";
    }

    function unlockAudio() {
      if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }
    }

    function createConfetti() {
      confetti.innerHTML = "";
      const colors = ["#39ff88", "#44ccff", "#9b5cff", "#ffe066", "#ff3b5c"];
      for (let i = 0; i < 72; i += 1) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.background = colors[i % colors.length];
        particle.style.animationDelay = `${Math.random() * 380}ms`;
        particle.style.animationDuration = `${900 + Math.random() * 900}ms`;
        confetti.appendChild(particle);
      }
      setTimeout(() => confetti.innerHTML = "", 2400);
    }

    function shuffle(array) {
      const copy = [...array];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function wait(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    renderCampaigns();

