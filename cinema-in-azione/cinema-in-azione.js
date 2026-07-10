(function () {
  const STORAGE_KEY = "sdac_cinema_azione_progress_v2";
  const QUESTIONS_PER_GAME = 10;

  let currentGame = null;

  function getProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch (err) { return {}; }
  }

  function saveProgress(progress) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
    catch (err) { /* localStorage non disponibile */ }
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>'"]/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
    }[char]));
  }

  function formatCount(value, singular, plural) {
    const n = Number(value) || 0;
    return `${n} ${n === 1 ? singular : plural}`;
  }

  function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getCiaData() {
    return window.CIA_DATA || { modules: {}, categories: {} };
  }

  function getModuleData(moduleId) {
    const data = getCiaData();
    const moduleData = data.modules?.[moduleId];
    if (!moduleData) return null;
    const categoryIds = Array.isArray(moduleData.categoryIds) ? moduleData.categoryIds : [];
    const categories = categoryIds.map((id) => data.categories?.[id]).filter(Boolean);
    return { ...moduleData, categories };
  }

  function getLevelNumbers(category) {
    const levels = category?.levels || {};
    return Object.keys(levels)
      .map((value) => Number(value))
      .filter((value) => Number.isFinite(value))
      .sort((a, b) => a - b);
  }

  function getQuestionsForLevel(category, level) {
    const questions = category?.levels?.[String(level)] || category?.levels?.[Number(level)] || [];
    return Array.isArray(questions) ? questions : [];
  }

  function getAllCategoryQuestions(category) {
    return getLevelNumbers(category).flatMap((level) => getQuestionsForLevel(category, level));
  }

  function isQuestionCompleted(progress, categoryId, questionId) {
    return !!progress?.[categoryId]?.questions?.[questionId]?.completed;
  }

  function getModuleStats(moduleData, progress) {
    const categories = Array.isArray(moduleData?.categories) ? moduleData.categories : [];
    const categoryCount = categories.length;
    const quizCount = categories.reduce((total, category) => total + getAllCategoryQuestions(category).length, 0);
    const completedCount = categories.reduce((total, category) => {
      return total + getAllCategoryQuestions(category).filter((q) => isQuestionCompleted(progress, category.id, q.id)).length;
    }, 0);
    const percent = quizCount ? Math.round((completedCount / quizCount) * 100) : 0;
    return { categoryCount, quizCount, completedCount, percent };
  }

  function getCategoryProgress(category, progress) {
    const questions = getAllCategoryQuestions(category);
    const completedQuestions = questions.filter((q) => isQuestionCompleted(progress, category.id, q.id)).length;
    const levels = getLevelNumbers(category);
    const completedLevels = levels.filter((level) => {
      const levelQuestions = getQuestionsForLevel(category, level);
      return levelQuestions.length > 0 && levelQuestions.every((q) => isQuestionCompleted(progress, category.id, q.id));
    }).length;
    return { questions: questions.length, completedQuestions, levels: levels.length, completedLevels };
  }

  function getLevelProgress(category, level, progress) {
    const questions = getQuestionsForLevel(category, level);
    const completed = questions.filter((q) => isQuestionCompleted(progress, category.id, q.id)).length;
    const sessions = progress?.[category.id]?.levels?.[level]?.sessions || 0;
    const bestScore = progress?.[category.id]?.levels?.[level]?.bestScore ?? null;
    return {
      total: questions.length,
      completed,
      sessions,
      bestScore,
      isComplete: questions.length > 0 && completed === questions.length
    };
  }

  function findCategory(moduleId, categoryId) {
    const moduleData = getModuleData(moduleId);
    return moduleData?.categories.find((category) => category.id === categoryId) || null;
  }

  function buildGame(moduleId, categoryId, level) {
    const category = findCategory(moduleId, categoryId);
    const questions = getQuestionsForLevel(category, level);
    if (!category || !questions.length) return null;

    const selectedQuestions = shuffleArray(questions).slice(0, Math.min(QUESTIONS_PER_GAME, questions.length));

    return {
      moduleId,
      categoryId,
      level: Number(level),
      questions: selectedQuestions,
      currentIndex: 0,
      answers: [],
      startedAt: new Date().toISOString()
    };
  }

  function initCinemaAction() {
    const root = document.getElementById("cinemaActionApp");
    const modulesEl = document.getElementById("ciaModules");
    const workspace = document.getElementById("ciaWorkspace");
    const infoBtn = document.getElementById("ciaInfoBtn");
    const infoPanel = document.getElementById("ciaInfoPanel");
    const infoClose = document.getElementById("ciaInfoClose");
    if (!root || !modulesEl || !workspace) return;

    const modules = window.CINEMA_ACTION_MODULES || [];
    const progress = getProgress();

    infoBtn?.addEventListener("click", () => { infoPanel.hidden = !infoPanel.hidden; });
    infoClose?.addEventListener("click", () => { infoPanel.hidden = true; });

    function renderModules() {
      modulesEl.innerHTML = modules.map((mod) => {
        const moduleData = getModuleData(mod.id);
        const stats = getModuleStats(moduleData, progress);
        const statusLabel = mod.available ? `${stats.percent}% completato` : escapeHtml(mod.status);
        const hasData = stats.categoryCount || stats.quizCount;

        return `
          <button class="ciaModuleCard" type="button" data-cia-module="${escapeHtml(mod.id)}" ${mod.available ? "" : "disabled"}>
            <span class="ciaModuleIcon" aria-hidden="true">${escapeHtml(mod.icon)}</span>
            <strong>${escapeHtml(mod.title)}</strong>
            <span class="ciaModuleMeta">${hasData ? `${formatCount(stats.categoryCount, "categoria", "categorie")} · ${formatCount(stats.quizCount, "quiz", "quiz")}` : "Categorie e quiz in preparazione"}</span>
            <span class="ciaModuleProgress" aria-label="Progresso ${escapeHtml(mod.title)}: ${stats.percent}%">
              <span style="width:${stats.percent}%"></span>
            </span>
            <span class="ciaModuleStatus">${statusLabel}</span>
          </button>
        `;
      }).join("");
    }

    function showCinemaHome() {
      currentGame = null;
      root.classList.remove("is-module-open");
      workspace.innerHTML = "";
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function renderModule(moduleId) {
      currentGame = null;
      const moduleData = getModuleData(moduleId);
      if (!moduleData) return;
      root.classList.add("is-module-open");
      workspace.innerHTML = `
        <div class="ciaBackRow">
          <div>
            <h2>${escapeHtml(moduleData.icon)} ${escapeHtml(moduleData.title)}</h2>
            <p class="muted">${escapeHtml(moduleData.description || "Scegli una categoria. Ogni categoria contiene 5 livelli di difficoltà.")}</p>
          </div>
          <button class="chip chip--button" type="button" data-cia-clear-workspace>Chiudi modulo</button>
        </div>
        <div class="ciaCategories">
          ${moduleData.categories.map((category) => {
            const catProgress = getCategoryProgress(category, progress);
            return `
              <button class="ciaCategoryCard" type="button" data-cia-module-id="${escapeHtml(moduleId)}" data-cia-category="${escapeHtml(category.id)}">
                <span class="ciaCategoryIcon" aria-hidden="true">${escapeHtml(category.icon)}</span>
                <strong>${escapeHtml(category.title)}</strong>
                <small class="muted">${escapeHtml(category.description)}</small>
                <span class="ciaCategoryProgress">${catProgress.completedLevels}/${catProgress.levels} livelli · ${catProgress.completedQuestions}/${catProgress.questions} quiz</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function renderLevels(moduleId, categoryId) {
      currentGame = null;
      const category = findCategory(moduleId, categoryId);
      if (!category) return;
      const levels = getLevelNumbers(category);
      workspace.innerHTML = `
        <div class="ciaBackRow">
          <div>
            <h2>${escapeHtml(category.icon)} ${escapeHtml(category.title)}</h2>
            <p class="muted">Scegli il livello. Ogni partita contiene fino a ${QUESTIONS_PER_GAME} domande casuali, senza ripetizioni nella stessa partita.</p>
          </div>
          <button class="chip chip--button" type="button" data-cia-open-module="${escapeHtml(moduleId)}">Torna alle categorie</button>
        </div>
        <div class="ciaLevels">
          ${levels.map((level) => {
            const levelProgress = getLevelProgress(category, level, progress);
            const bestScoreText = levelProgress.bestScore === null ? "" : ` · miglior risultato ${levelProgress.bestScore}%`;
            return `<button class="ciaLevelBtn ${levelProgress.isComplete ? "is-complete" : ""}" type="button" data-cia-module-id="${escapeHtml(moduleId)}" data-cia-category="${escapeHtml(category.id)}" data-cia-level="${level}">
              <strong>Livello ${level}</strong>
              <span class="muted">${levelProgress.completed}/${levelProgress.total} quiz visti${bestScoreText}</span>
            </button>`;
          }).join("")}
        </div>
      `;
    }

    function renderGameQuestion() {
      if (!currentGame) return;
      const category = findCategory(currentGame.moduleId, currentGame.categoryId);
      const question = currentGame.questions[currentGame.currentIndex];
      if (!category || !question) return;

      const currentNumber = currentGame.currentIndex + 1;
      const total = currentGame.questions.length;

      workspace.innerHTML = `
        <div class="ciaBackRow">
          <button class="chip chip--button" type="button" data-cia-module-id="${escapeHtml(currentGame.moduleId)}" data-cia-levels="${escapeHtml(currentGame.categoryId)}">← Livelli</button>
          <span class="ciaMiniTag">${escapeHtml(category.title)} · Livello ${currentGame.level} · Domanda ${currentNumber}/${total}</span>
        </div>
        <article class="card ciaQuestionCard" data-cia-module-id="${escapeHtml(currentGame.moduleId)}" data-cia-category-id="${escapeHtml(currentGame.categoryId)}" data-cia-level-current="${currentGame.level}" data-cia-question-id="${escapeHtml(question.id)}">
          <div class="ciaQuestionTop">
            <h3 class="ciaQuestionTitle">${escapeHtml(question.question)}</h3>
            <span class="ciaMiniTag">${currentNumber}/${total}</span>
          </div>
          <div class="ciaAnswerGrid">
            ${question.answers.map((answer, index) => `
              <button class="ciaAnswerBtn" type="button" data-cia-answer="${index}">${escapeHtml(answer)}</button>
            `).join("")}
          </div>
          <div id="ciaFeedback" class="ciaFeedback" hidden></div>
          <div class="ciaResultActions" id="ciaQuestionActions" hidden>
            <button class="chip chip--primary" type="button" data-cia-next-question>${currentNumber >= total ? "Vedi risultato" : "Prossima domanda"}</button>
            <button class="chip chip--button" type="button" data-cia-module-id="${escapeHtml(currentGame.moduleId)}" data-cia-levels="${escapeHtml(currentGame.categoryId)}">Esci dalla partita</button>
          </div>
        </article>
      `;
    }

    function startGame(moduleId, categoryId, level) {
      currentGame = buildGame(moduleId, categoryId, level);
      if (!currentGame) return;
      renderGameQuestion();
    }

    function answerCurrentQuestion(answerBtn) {
      if (!currentGame) return;

      const question = currentGame.questions[currentGame.currentIndex];
      if (!question || currentGame.answers[currentGame.currentIndex]) return;

      const selected = Number(answerBtn.getAttribute("data-cia-answer"));
      const isCorrect = selected === question.correct;

      currentGame.answers[currentGame.currentIndex] = {
        questionId: question.id,
        selected,
        correct: isCorrect
      };

      workspace.querySelectorAll("[data-cia-answer]").forEach((btn) => {
        btn.disabled = true;
        const idx = Number(btn.getAttribute("data-cia-answer"));
        if (idx === question.correct) btn.classList.add("is-correct");
        if (idx === selected && !isCorrect) btn.classList.add("is-wrong");
      });

      progress[currentGame.categoryId] = progress[currentGame.categoryId] || { questions: {}, levels: {} };
      progress[currentGame.categoryId].questions = progress[currentGame.categoryId].questions || {};
      progress[currentGame.categoryId].questions[question.id] = {
        completed: true,
        correct: isCorrect,
        selected,
        level: currentGame.level,
        updatedAt: new Date().toISOString()
      };
      saveProgress(progress);
      renderModules();

      const feedback = document.getElementById("ciaFeedback");
      if (feedback) {
        feedback.hidden = false;
        feedback.innerHTML = `<strong>${isCorrect ? "Corretto." : "Non corretto."}</strong> ${escapeHtml(question.explanation)}`;
      }

      const actions = document.getElementById("ciaQuestionActions");
      if (actions) actions.hidden = false;
    }

    function goToNextQuestionOrResult() {
      if (!currentGame) return;
      if (currentGame.currentIndex < currentGame.questions.length - 1) {
        currentGame.currentIndex += 1;
        renderGameQuestion();
        return;
      }
      renderGameResult();
    }

    function renderGameResult() {
      if (!currentGame) return;

      const category = findCategory(currentGame.moduleId, currentGame.categoryId);
      const total = currentGame.questions.length;
      const correctCount = currentGame.answers.filter((answer) => answer?.correct).length;
      const wrongCount = total - correctCount;
      const score = total ? Math.round((correctCount / total) * 100) : 0;

      progress[currentGame.categoryId] = progress[currentGame.categoryId] || { questions: {}, levels: {} };
      progress[currentGame.categoryId].levels = progress[currentGame.categoryId].levels || {};
      const previousLevel = progress[currentGame.categoryId].levels[currentGame.level] || {};
      progress[currentGame.categoryId].levels[currentGame.level] = {
        sessions: (Number(previousLevel.sessions) || 0) + 1,
        bestScore: previousLevel.bestScore === undefined ? score : Math.max(Number(previousLevel.bestScore) || 0, score),
        lastScore: score,
        lastCorrect: correctCount,
        lastTotal: total,
        completed: true,
        updatedAt: new Date().toISOString()
      };
      saveProgress(progress);
      renderModules();

      const reviewRows = currentGame.questions.map((question, index) => {
        const answer = currentGame.answers[index];
        const selectedText = question.answers?.[answer?.selected] ?? "—";
        const correctText = question.answers?.[question.correct] ?? "—";
        return `
          <div class="ciaFeedback">
            <strong>${index + 1}. ${answer?.correct ? "Corretta" : "Sbagliata"}</strong><br>
            <span class="muted">Risposta data: ${escapeHtml(selectedText)}</span><br>
            <span class="muted">Risposta corretta: ${escapeHtml(correctText)}</span><br>
            ${escapeHtml(question.explanation)}
          </div>
        `;
      }).join("");

      workspace.innerHTML = `
        <article class="card ciaQuestionCard">
          <span class="ciaMiniTag">Risultato finale</span>
          <h2>${escapeHtml(category?.title || "Quiz")} · Livello ${currentGame.level}</h2>
          <div class="ciaResultScore">${score}%</div>
          <p class="muted">Hai risposto correttamente a <strong>${correctCount}</strong> domande su <strong>${total}</strong>. Errori: <strong>${wrongCount}</strong>.</p>
          <div class="ciaResultActions">
            <button class="chip chip--primary" type="button" data-cia-restart-game>Rifai partita</button>
            <button class="chip chip--button" type="button" data-cia-module-id="${escapeHtml(currentGame.moduleId)}" data-cia-levels="${escapeHtml(currentGame.categoryId)}">Torna ai livelli</button>
            <button class="chip chip--button" type="button" data-cia-open-module="${escapeHtml(currentGame.moduleId)}">Torna alle categorie</button>
          </div>
          <div class="ciaResultReview">
            ${reviewRows}
          </div>
        </article>
      `;
    }

    modulesEl.addEventListener("click", (event) => {
      const button = event.target.closest("[data-cia-module]");
      if (!button || button.disabled) return;
      renderModule(button.getAttribute("data-cia-module"));
    });

    workspace.addEventListener("click", (event) => {
      const target = event.target;
      const closeBtn = target.closest?.("[data-cia-clear-workspace]");
      if (closeBtn) { showCinemaHome(); return; }

      const openModule = target.closest?.("[data-cia-open-module]");
      if (openModule) { renderModule(openModule.getAttribute("data-cia-open-module")); return; }

      const restartBtn = target.closest?.("[data-cia-restart-game]");
      if (restartBtn && currentGame) {
        startGame(currentGame.moduleId, currentGame.categoryId, currentGame.level);
        return;
      }

      const nextBtn = target.closest?.("[data-cia-next-question]");
      if (nextBtn) {
        goToNextQuestionOrResult();
        return;
      }

      const categoryBtn = target.closest?.("[data-cia-category]");
      if (categoryBtn && !categoryBtn.hasAttribute("data-cia-level")) {
        renderLevels(categoryBtn.getAttribute("data-cia-module-id"), categoryBtn.getAttribute("data-cia-category"));
        return;
      }

      const levelsBtn = target.closest?.("[data-cia-levels]");
      if (levelsBtn) {
        renderLevels(levelsBtn.getAttribute("data-cia-module-id") || "regia", levelsBtn.getAttribute("data-cia-levels"));
        return;
      }

      const levelBtn = target.closest?.("[data-cia-level]");
      if (levelBtn) {
        startGame(levelBtn.getAttribute("data-cia-module-id"), levelBtn.getAttribute("data-cia-category"), Number(levelBtn.getAttribute("data-cia-level")));
        return;
      }

      const answerBtn = target.closest?.("[data-cia-answer]");
      if (answerBtn) {
        answerCurrentQuestion(answerBtn);
      }
    });

    renderModules();
  }

  document.addEventListener("DOMContentLoaded", initCinemaAction);
})();
