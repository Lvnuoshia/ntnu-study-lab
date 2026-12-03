(() => {
  "use strict";

  const payload = window.EXAM_DATA || { exams: [], sources: [] };
  const exams = Array.isArray(payload.exams) ? payload.exams : [];
  const sources = Array.isArray(payload.sources) ? payload.sources : [];
  const allQuestions = exams.flatMap((exam) =>
    (exam.questions || []).map((question, index) => ({
      ...question,
      year: exam.year,
      sourcePath: exam.sourcePath,
      sourceUrl: sources.find((item) => item.year === exam.year)?.sourceUrl || "",
      id: question.id || String(exam.year) + "-" + String(index + 1),
      options: question.options || [],
      correctOptionKeys: question.correctOptionKeys || [],
      keyPoints: question.keyPoints || [],
      topic: question.topic || "其他",
    })),
  );

  const STORAGE_KEY = "ntnu-glis-cs-sprint-v1";
  const RECOVERY_KEY = STORAGE_KEY + "-recovery";
  const SCHEMA_VERSION = 2;
  const OBJECTIVE_TYPES = new Set(["single", "multiple", "true_false"]);
  const VALID_MODES = new Set(["year", "subject", "random", "wrong", "frequent", "weak", "daily"]);
  const TYPE_LABELS = {
    single: "單選",
    multiple: "複選",
    true_false: "是非",
    short: "簡答",
    essay: "申論",
    calculation: "計算",
  };
  const FAMILIARITY_LABELS = {
    unknown: "完全不懂",
    slight: "略懂",
    familiar: "熟悉",
    mastered: "完全掌握",
  };
  const MASTERY_LABELS = ["待加強", "初步理解", "穩定", "已掌握"];
  const MODE_COPY = {
    year: ["歷年考古題", "依同一學年度完整練習；可用左側篩選切換年度。"],
    subject: ["依學科分類", "集中練習同一考點，建立可連結的觀念脈絡。"],
    random: ["隨機刷題", "從目前題庫抽出一題，適合零碎時間快速練習。"],
    wrong: ["錯題重練", "曾答錯且尚未達穩定的題目會留在這裡。"],
    frequent: ["高頻考點", "依歷年出題次數，集中練習前三大高頻考點。"],
    weak: ["弱點強化", "綜合作答錯誤、到期複習與掌握程度動態排序。"],
    daily: ["每日學習任務", "每天固定 10 題；重新整理後仍是同一組。"],
  };

  const defaultState = {
    schemaVersion: SCHEMA_VERSION,
    answered: {},
    attempts: {},
    bookmarked: [],
    drafts: {},
    filters: { search: "", year: "all", topic: "all", type: "all", unanswered: false, bookmarked: false },
    theme: "dark",
    practiceMode: "year",
    randomQuestionId: null,
    lastQuestionId: null,
    daily: { date: "", questionIds: [], completedIds: [] },
    sprintHistory: [],
  };

  let state = loadState();
  let visibleLimit = 10;
  let filteredQuestions = [...allQuestions];
  let sprint = emptySprint();

  const els = {
    search: document.querySelector("#search-input"),
    year: document.querySelector("#year-filter"),
    topic: document.querySelector("#topic-filter"),
    type: document.querySelector("#type-filter"),
    unanswered: document.querySelector("#unanswered-only"),
    bookmarked: document.querySelector("#bookmarked-only"),
    list: document.querySelector("#question-list"),
    empty: document.querySelector("#empty-state"),
    filteredCount: document.querySelector("#filtered-count"),
    loadMore: document.querySelector("#load-more"),
    template: document.querySelector("#question-template"),
    practiceTitle: document.querySelector("#practice-title"),
    modeDescription: document.querySelector("#mode-description"),
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function isPlainObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function toIso(value) {
    const date = value ? new Date(value) : new Date();
    return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
  }

  function addDays(value, days) {
    const date = new Date(value);
    date.setDate(date.getDate() + days);
    return date.toISOString();
  }

  function localDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return String(year) + "-" + month + "-" + day;
  }

  function inferredLegacyCorrect(entry) {
    if (typeof entry.correct === "boolean") return entry.correct;
    if (entry.status === "correct") return true;
    if (entry.status === "reviewed") return true;
    if (entry.status === "needs_review") return false;
    return null;
  }

  function migrateState(saved) {
    const base = cloneDefaultState();
    if (!isPlainObject(saved)) return base;

    const migrated = {
      ...base,
      ...saved,
      schemaVersion: SCHEMA_VERSION,
      filters: { ...base.filters, ...(isPlainObject(saved.filters) ? saved.filters : {}) },
      answered: isPlainObject(saved.answered) ? { ...saved.answered } : {},
      attempts: isPlainObject(saved.attempts) ? { ...saved.attempts } : {},
      daily: { ...base.daily, ...(isPlainObject(saved.daily) ? saved.daily : {}) },
    };
    migrated.bookmarked = Array.isArray(saved.bookmarked) ? [...saved.bookmarked] : [];
    migrated.drafts = isPlainObject(saved.drafts) ? { ...saved.drafts } : {};
    migrated.sprintHistory = Array.isArray(saved.sprintHistory) ? [...saved.sprintHistory] : [];
    migrated.practiceMode = VALID_MODES.has(saved.practiceMode) ? saved.practiceMode : "year";

    Object.entries(migrated.answered).forEach(([questionId, rawEntry]) => {
      const legacy = isPlainObject(rawEntry) ? { ...rawEntry } : {};
      let attempts = Array.isArray(migrated.attempts[questionId])
        ? migrated.attempts[questionId].map((attempt) => ({ ...attempt }))
        : [];
      if (!attempts.length) {
        const timestamp = toIso(legacy.lastReviewedAt || legacy.at);
        attempts = [{
          attemptNumber: 1,
          timestamp,
          selectedAnswer: legacy.selectedAnswer ?? null,
          correct: inferredLegacyCorrect(legacy),
          durationSeconds: Number.isFinite(legacy.durationSeconds) ? legacy.durationSeconds : null,
          familiarity: legacy.familiarity || null,
          status: legacy.status || "migrated",
          migratedFromV1: true,
          legacySnapshot: legacy,
        }];
      }
      attempts = attempts.map((attempt, index) => ({
        ...attempt,
        attemptNumber: Number(attempt.attemptNumber) || index + 1,
        timestamp: toIso(attempt.timestamp || attempt.at),
        selectedAnswer: attempt.selectedAnswer ?? null,
        correct: typeof attempt.correct === "boolean" ? attempt.correct : null,
        durationSeconds: Number.isFinite(attempt.durationSeconds) ? Math.max(0, Math.round(attempt.durationSeconds)) : null,
        familiarity: FAMILIARITY_LABELS[attempt.familiarity] ? attempt.familiarity : null,
      }));
      migrated.attempts[questionId] = attempts;
      migrated.answered[questionId] = summarizeAttempts(attempts, legacy);
    });

    Object.entries(migrated.attempts).forEach(([questionId, rawAttempts]) => {
      if (migrated.answered[questionId] || !Array.isArray(rawAttempts) || !rawAttempts.length) return;
      const attempts = rawAttempts.map((attempt, index) => ({
        ...attempt,
        attemptNumber: Number(attempt.attemptNumber) || index + 1,
        timestamp: toIso(attempt.timestamp || attempt.at),
      }));
      migrated.attempts[questionId] = attempts;
      migrated.answered[questionId] = summarizeAttempts(attempts, {});
    });
    return migrated;
  }

  function loadState() {
    let raw = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : null;
      const migrated = migrateState(saved);
      if (raw && (!saved || saved.schemaVersion !== SCHEMA_VERSION)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      }
      return migrated;
    } catch (error) {
      if (raw) {
        try {
          localStorage.setItem(RECOVERY_KEY, JSON.stringify({
            reason: "parse-error",
            savedAt: new Date().toISOString(),
            raw,
          }));
        } catch (recoveryError) {
          console.warn("無法建立損壞紀錄的復原副本。", recoveryError);
          return cloneDefaultState();
        }
      }
      console.warn("無法讀取學習紀錄；原始內容已保留在 recovery key，並使用空白狀態。", error);
      return cloneDefaultState();
    }
  }

  function saveState() {
    state.schemaVersion = SCHEMA_VERSION;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("學習紀錄暫時無法儲存。", error);
    }
    updateStats();
  }

  function consecutiveCorrectCount(attempts) {
    let count = 0;
    for (let index = attempts.length - 1; index >= 0; index -= 1) {
      if (attempts[index].correct !== true) break;
      count += 1;
    }
    return count;
  }

  function masteryFromAttempts(attempts) {
    if (!attempts.length) return 0;
    const latest = attempts[attempts.length - 1];
    if (latest.correct !== true) return 0;
    const streak = consecutiveCorrectCount(attempts);
    if (streak < 2) return 1;
    if (streak >= 3 && latest.familiarity === "mastered") return 3;
    return 2;
  }

  function reviewIntervalDays(attempts) {
    if (!attempts.length) return 1;
    const latest = attempts[attempts.length - 1];
    const streak = consecutiveCorrectCount(attempts);
    if (latest.correct === false || !latest.familiarity || latest.familiarity === "unknown") return 1;
    if (latest.familiarity === "slight") return 2;
    if (latest.correct !== true) return latest.familiarity === "mastered" ? 7 : 3;
    if (latest.familiarity === "familiar") return streak >= 2 ? 7 : 3;
    if (latest.familiarity === "mastered") {
      if (streak >= 3) return 30;
      if (streak >= 2) return 14;
      return 3;
    }
    return 1;
  }

  function summarizeAttempts(attempts, previous = {}) {
    if (!attempts.length) return { ...previous };
    const latest = attempts[attempts.length - 1];
    const mastery = masteryFromAttempts(attempts);
    const interval = Number(latest.reviewIntervalDays) || reviewIntervalDays(attempts);
    const nextReviewAt = latest.nextReviewAt || addDays(latest.timestamp, interval);
    const status = latest.status
      || (latest.correct === true ? "correct" : latest.correct === false ? "needs_review" : "reviewed");
    return {
      ...previous,
      status,
      at: new Date(latest.timestamp).getTime(),
      lastReviewedAt: latest.timestamp,
      nextReviewAt,
      mastery,
      attemptCount: attempts.length,
      selectedAnswer: latest.selectedAnswer ?? null,
      correct: latest.correct,
      durationSeconds: latest.durationSeconds,
      familiarity: latest.familiarity || null,
    };
  }

  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = state.theme;
    document.querySelector("#theme-toggle").textContent = state.theme === "light" ? "◐" : "☼";
    saveState();
  }

  function populateFilters() {
    const years = [...new Set(exams.map((exam) => exam.year))].sort((a, b) => b - a);
    const topics = [...new Set(allQuestions.map((question) => question.topic))].sort((a, b) => a.localeCompare(b, "zh-Hant"));
    years.forEach((year) => els.year.add(new Option(String(year) + " 學年度", String(year))));
    topics.forEach((topic) => els.topic.add(new Option(topic, topic)));

    els.search.value = state.filters.search || "";
    els.year.value = years.some((year) => String(year) === String(state.filters.year)) ? String(state.filters.year) : "all";
    els.topic.value = topics.includes(state.filters.topic) ? state.filters.topic : "all";
    els.type.value = ["all", "objective", "written"].includes(state.filters.type) ? state.filters.type : "all";
    els.unanswered.checked = Boolean(state.filters.unanswered);
    els.bookmarked.checked = Boolean(state.filters.bookmarked);
  }

  function collectFilters() {
    state.filters = {
      search: els.search.value.trim(),
      year: els.year.value,
      topic: els.topic.value,
      type: els.type.value,
      unanswered: els.unanswered.checked,
      bookmarked: els.bookmarked.checked,
    };
  }

  function syncFilters() {
    collectFilters();
    visibleLimit = 10;
    saveState();
    applyFilters();
  }

  function resetFilterControls() {
    els.search.value = "";
    els.year.value = "all";
    els.topic.value = "all";
    els.type.value = "all";
    els.unanswered.checked = false;
    els.bookmarked.checked = false;
    collectFilters();
  }

  function topicCounts() {
    const counts = new Map();
    allQuestions.forEach((question) => counts.set(question.topic, (counts.get(question.topic) || 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }

  function topTopics(limit = 3) {
    return topicCounts().slice(0, limit).map(([topic]) => topic);
  }

  function attemptsFor(questionId) {
    return Array.isArray(state.attempts[questionId]) ? state.attempts[questionId] : [];
  }

  function isWrongQuestion(question) {
    const attempts = attemptsFor(question.id);
    return attempts.some((attempt) => attempt.correct === false)
      && Number(state.answered[question.id]?.mastery || 0) < 2;
  }

  function isDue(question) {
    const summary = state.answered[question.id];
    return Boolean(summary?.nextReviewAt) && new Date(summary.nextReviewAt).getTime() <= Date.now();
  }

  function questionWeaknessScore(question) {
    const attempts = attemptsFor(question.id);
    const wrong = attempts.filter((attempt) => attempt.correct === false).length;
    const mastery = Number(state.answered[question.id]?.mastery || 0);
    return wrong * 6 + (isDue(question) ? 4 : 0) + (attempts.length ? 3 - mastery : 1);
  }

  function weakQuestions() {
    const topicScores = new Map();
    allQuestions.forEach((question) => {
      topicScores.set(question.topic, (topicScores.get(question.topic) || 0) + questionWeaknessScore(question));
    });
    const weakTopics = new Set(
      [...topicScores.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([topic]) => topic),
    );
    return allQuestions
      .filter((question) => weakTopics.has(question.topic))
      .sort((a, b) => questionWeaknessScore(b) - questionWeaknessScore(a));
  }

  function seededShuffle(items, seedText) {
    let seed = 2166136261;
    for (let index = 0; index < seedText.length; index += 1) {
      seed ^= seedText.charCodeAt(index);
      seed = Math.imul(seed, 16777619);
    }
    const output = [...items];
    for (let index = output.length - 1; index > 0; index -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const swap = seed % (index + 1);
      [output[index], output[swap]] = [output[swap], output[index]];
    }
    return output;
  }

  function ensureDailyTask() {
    const today = localDateKey();
    const validIds = new Set(allQuestions.map((question) => question.id));
    const currentIds = Array.isArray(state.daily.questionIds)
      ? state.daily.questionIds.filter((id) => validIds.has(id))
      : [];
    const targetSize = Math.min(10, allQuestions.length);
    if (state.daily.date === today && currentIds.length === targetSize) {
      state.daily.questionIds = currentIds;
      state.daily.completedIds = Array.isArray(state.daily.completedIds)
        ? state.daily.completedIds.filter((id) => currentIds.includes(id))
        : [];
      return;
    }

    const priority = [
      ...allQuestions.filter(isDue),
      ...allQuestions.filter(isWrongQuestion),
      ...allQuestions.filter((question) => !state.answered[question.id]),
    ];
    const remainder = seededShuffle(allQuestions, today);
    const selected = [];
    [...priority, ...remainder].forEach((question) => {
      if (selected.length < 10 && !selected.some((item) => item.id === question.id)) selected.push(question);
    });
    state.daily = { date: today, questionIds: selected.map((question) => question.id), completedIds: [] };
  }

  function baseFilteredQuestions() {
    const filters = state.filters;
    const query = String(filters.search || "").toLocaleLowerCase("zh-Hant");
    return allQuestions.filter((question) => {
      const haystack = String(question.prompt) + " " + question.topic + " " + String(question.modelAnswer || "");
      const objective = OBJECTIVE_TYPES.has(question.type);
      return (!query || haystack.toLocaleLowerCase("zh-Hant").includes(query))
        && (filters.year === "all" || String(question.year) === String(filters.year))
        && (filters.topic === "all" || question.topic === filters.topic)
        && (filters.type === "all" || (filters.type === "objective" ? objective : !objective))
        && (!filters.unanswered || !state.answered[question.id])
        && (!filters.bookmarked || state.bookmarked.includes(question.id));
    });
  }

  function applyModeFilter(questions) {
    const mode = state.practiceMode;
    if (mode === "random") {
      const randomId = state.randomQuestionId;
      return questions.filter((question) => question.id === randomId);
    }
    if (mode === "wrong") return questions.filter(isWrongQuestion);
    if (mode === "frequent") {
      const topics = new Set(topTopics(3));
      return questions.filter((question) => topics.has(question.topic));
    }
    if (mode === "weak") {
      const order = new Map(weakQuestions().map((question, index) => [question.id, index]));
      return questions.filter((question) => order.has(question.id)).sort((a, b) => order.get(a.id) - order.get(b.id));
    }
    if (mode === "daily") {
      ensureDailyTask();
      const order = new Map(state.daily.questionIds.map((id, index) => [id, index]));
      return questions.filter((question) => order.has(question.id)).sort((a, b) => order.get(a.id) - order.get(b.id));
    }
    return questions;
  }

  function applyFilters() {
    filteredQuestions = applyModeFilter(baseFilteredQuestions());
    visibleLimit = Math.max(10, Math.min(visibleLimit, filteredQuestions.length || 10));
    const modeCopy = MODE_COPY[state.practiceMode] || MODE_COPY.year;
    els.practiceTitle.textContent = state.practiceMode === "year" && state.filters.year !== "all"
      ? String(state.filters.year) + " 學年度題庫"
      : modeCopy[0];
    els.modeDescription.textContent = modeCopy[1];
    els.filteredCount.textContent = String(filteredQuestions.length) + " 題";
    renderQuestionList();
    updateModeButtons();
  }

  function activateMode(mode) {
    if (mode === "timed") {
      updateModeButtons("timed");
      startSprint(allQuestions);
      return;
    }
    if (!VALID_MODES.has(mode)) return;
    state.practiceMode = mode;
    resetFilterControls();
    if (mode === "year" && exams.length) {
      els.year.value = String([...exams].sort((a, b) => b.year - a.year)[0].year);
    } else if (mode === "subject") {
      els.topic.value = topTopics(1)[0] || "all";
    } else if (mode === "random") {
      const question = allQuestions[Math.floor(Math.random() * allQuestions.length)];
      state.randomQuestionId = question?.id || null;
    }
    collectFilters();
    visibleLimit = 10;
    switchView("practice");
    saveState();
    applyFilters();
    document.querySelector(".workspace").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateModeButtons(temporaryMode = null) {
    const activeMode = temporaryMode || state.practiceMode;
    document.querySelectorAll(".mode-card").forEach((button) => {
      const active = button.dataset.mode === activeMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    setModeCount("year", String(exams.length) + " 年");
    setModeCount("subject", String(new Set(allQuestions.map((question) => question.topic)).size) + " 類");
    setModeCount("wrong", String(allQuestions.filter(isWrongQuestion).length) + " 題");
    setModeCount("frequent", topTopics(3).join(" · "));
    setModeCount("weak", String(weakQuestions().length) + " 題");
    ensureDailyTask();
    setModeCount("daily", String(state.daily.completedIds.length) + " / " + String(state.daily.questionIds.length));
  }

  function setModeCount(mode, value) {
    const element = document.querySelector("[data-mode-count='" + mode + "']");
    if (element) element.textContent = value;
  }

  function renderQuestionList() {
    els.list.replaceChildren();
    filteredQuestions.slice(0, visibleLimit).forEach((question) => els.list.append(renderQuestionCard(question)));
    els.empty.hidden = filteredQuestions.length > 0;
    els.loadMore.hidden = visibleLimit >= filteredQuestions.length;
    if (!filteredQuestions.length) {
      els.empty.querySelector("h3").textContent = state.practiceMode === "wrong" ? "目前沒有待重練錯題" : "這組篩選沒有題目";
      els.empty.querySelector("p").textContent = state.practiceMode === "wrong"
        ? "答錯的題目會出現在這裡；連續答對後才會移出。"
        : "換個年份或考點，或重設篩選條件。";
    }
  }

  function isAutoGradable(question) {
    return OBJECTIVE_TYPES.has(question.type)
      && question.gradable !== false
      && Array.isArray(question.correctOptionKeys)
      && question.correctOptionKeys.length > 0;
  }

  function renderQuestionCard(question, { sprintMode = false } = {}) {
    const card = els.template.content.firstElementChild.cloneNode(true);
    card.dataset.questionId = question.id;
    card.dataset.startedAt = "";
    const markStarted = () => {
      if (!card.dataset.startedAt) card.dataset.startedAt = String(Date.now());
    };
    card.addEventListener("pointerdown", markStarted, { once: true });
    card.addEventListener("focusin", markStarted, { once: true });
    card.addEventListener("keydown", markStarted, { once: true });

    const tags = card.querySelector(".meta-tags");
    tags.append(tag(String(question.year) + " 學年度"), tag(TYPE_LABELS[question.type] || "題目"), tag(question.topic, "topic"));
    if (question.points !== null && question.points !== undefined) tags.append(tag(String(question.points) + " 分"));
    if (OBJECTIVE_TYPES.has(question.type) && !isAutoGradable(question)) tags.append(tag("不可自動評分", "warning"));

    const bookmark = card.querySelector(".bookmark-button");
    const bookmarked = state.bookmarked.includes(question.id);
    bookmark.classList.toggle("is-active", bookmarked);
    bookmark.textContent = bookmarked ? "★" : "☆";
    bookmark.setAttribute("aria-pressed", String(bookmarked));
    bookmark.addEventListener("click", () => {
      const set = new Set(state.bookmarked);
      set.has(question.id) ? set.delete(question.id) : set.add(question.id);
      state.bookmarked = [...set];
      saveState();
      bookmark.classList.toggle("is-active", set.has(question.id));
      bookmark.textContent = set.has(question.id) ? "★" : "☆";
      bookmark.setAttribute("aria-pressed", String(set.has(question.id)));
      if (state.filters.bookmarked && !sprintMode) applyFilters();
    });

    card.querySelector(".question-number").textContent = "第 " + String(question.number || question.id) + " 題";
    card.querySelector(".question-prompt").textContent = question.prompt;
    renderAnswerInput(question, card.querySelector(".answer-input"), { sprintMode });

    card.querySelector(".model-answer").textContent = question.modelAnswer || "此題暫無參考解答。";
    const provenance = card.querySelector(".solution-provenance");
    const aiInferred = question.answerSource === "ai_inferred"
      || question.answerProvenance?.sourceType === "ai_inferred";
    const verification = question.verificationStatus || question.answerProvenance?.verificationStatus;
    provenance.textContent = aiInferred
      ? "AI 推導參考答案 · " + (verification === "source_defect" ? "原題瑕疵" : "待人工驗證")
      : "非官方參考答案";
    const explanation = card.querySelector(".explanation");
    explanation.textContent = question.explanation || "";
    explanation.hidden = !question.explanation;
    const keyPointArea = card.querySelector(".key-points");
    question.keyPoints.forEach((point) => {
      const item = document.createElement("span");
      item.className = "key-point";
      item.textContent = point;
      keyPointArea.append(item);
    });

    const checkButton = card.querySelector(".check-answer");
    if (sprintMode) {
      checkButton.textContent = "儲存作答";
      checkButton.addEventListener("click", () => finalizeSprintAnswer(card, question, { showConfirmation: true }));
    } else {
      checkButton.addEventListener("click", () => revealSolution(card, question, { sprintMode: false }));
    }
    const summary = state.answered[question.id];
    if (summary) {
      checkButton.textContent = "再練一次";
      card.querySelector(".answer-hint").textContent = learningSummaryText(summary);
    }
    return card;
  }

  function renderAnswerInput(question, target, { sprintMode }) {
    const sprintResponse = sprintMode ? sprint.responses[question.id] : undefined;
    let options = question.options;
    if (question.type === "true_false" && options.length === 0) {
      options = [{ key: "T", text: "正確" }, { key: "F", text: "錯誤" }];
    }
    if (OBJECTIVE_TYPES.has(question.type) && options.length) {
      const selected = new Set(Array.isArray(sprintResponse) ? sprintResponse.map(String) : []);
      options.forEach((option) => {
        const label = document.createElement("label");
        label.className = "option-label";
        const input = document.createElement("input");
        input.type = question.type === "multiple" ? "checkbox" : "radio";
        input.name = (sprintMode ? "sprint-answer-" : "practice-answer-") + question.id;
        input.value = option.key;
        input.checked = selected.has(String(option.key));
        input.addEventListener("change", () => {
          if (!sprintMode) return;
          sprint.responses[question.id] = [...target.querySelectorAll("input:checked")].map((item) => item.value);
        });
        const text = document.createElement("span");
        text.textContent = String(option.key) + ". " + option.text;
        label.append(input, text);
        target.append(label);
      });
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.placeholder = question.type === "calculation" ? "寫下計算過程與答案…" : "先用自己的話完整作答…";
    textarea.value = typeof sprintResponse === "string" ? sprintResponse : String(state.drafts[question.id] || "");
    textarea.addEventListener("input", debounce(() => {
      if (sprintMode) {
        sprint.responses[question.id] = textarea.value;
      } else {
        state.drafts[question.id] = textarea.value;
        saveState();
      }
    }, 250));
    target.append(textarea);
  }

  function responseFromCard(card, question) {
    if (OBJECTIVE_TYPES.has(question.type)) {
      return [...card.querySelectorAll(".answer-input input:checked")].map((input) => input.value).sort();
    }
    return card.querySelector(".answer-input textarea")?.value || "";
  }

  function recordAttempt(question, details) {
    const attempts = attemptsFor(question.id).map((attempt) => ({ ...attempt }));
    const attempt = {
      attemptNumber: attempts.length + 1,
      timestamp: new Date().toISOString(),
      selectedAnswer: details.selectedAnswer,
      correct: typeof details.correct === "boolean" ? details.correct : null,
      durationSeconds: Math.max(1, Math.round(details.durationSeconds || 1)),
      familiarity: null,
      status: details.status,
      context: details.context || state.practiceMode,
      score: details.score || null,
    };
    attempts.push(attempt);
    state.attempts[question.id] = attempts;
    state.answered[question.id] = summarizeAttempts(attempts, state.answered[question.id] || {});
    state.lastQuestionId = question.id;
    if (state.daily.questionIds.includes(question.id) && !state.daily.completedIds.includes(question.id)) {
      state.daily.completedIds.push(question.id);
    }
    if (details.sprintMode) {
      sprint.results[question.id] = {
        attemptNumber: attempt.attemptNumber,
        correct: attempt.correct,
        status: attempt.status,
      };
    }
    return attempt;
  }

  function updateAttemptEvaluation(questionId, attemptNumber, details) {
    const attempts = attemptsFor(questionId).map((attempt) => ({ ...attempt }));
    const attempt = attempts.find((item) => item.attemptNumber === attemptNumber);
    if (!attempt) return;
    if (typeof details.correct === "boolean") attempt.correct = details.correct;
    if (details.status) attempt.status = details.status;
    if (details.score) attempt.score = details.score;
    if (attempt.familiarity) {
      const interval = reviewIntervalDays(attempts);
      attempt.reviewIntervalDays = interval;
      attempt.nextReviewAt = addDays(attempt.timestamp, interval);
    }
    if (attempt.familiarity) {
      delete attempt.reviewIntervalDays;
      delete attempt.nextReviewAt;
      const interval = reviewIntervalDays(attempts);
      attempt.reviewIntervalDays = interval;
      attempt.nextReviewAt = addDays(attempt.timestamp, interval);
    }
    state.attempts[questionId] = attempts;
    state.answered[questionId] = summarizeAttempts(attempts, state.answered[questionId] || {});
    if (sprint.results[questionId]?.attemptNumber === attemptNumber) {
      sprint.results[questionId].correct = attempt.correct;
      sprint.results[questionId].status = attempt.status;
    }
    saveState();
  }

  function applyFamiliarity(questionId, attemptNumber, familiarity) {
    const attempts = attemptsFor(questionId).map((attempt) => ({ ...attempt }));
    const attempt = attempts.find((item) => item.attemptNumber === attemptNumber);
    if (!attempt || !FAMILIARITY_LABELS[familiarity]) return state.answered[questionId];
    attempt.familiarity = familiarity;
    const interval = reviewIntervalDays(attempts);
    attempt.reviewIntervalDays = interval;
    attempt.nextReviewAt = addDays(attempt.timestamp, interval);
    state.attempts[questionId] = attempts;
    state.answered[questionId] = summarizeAttempts(attempts, state.answered[questionId] || {});
    saveState();
    return state.answered[questionId];
  }

  function revealSolution(card, question, { sprintMode }) {
    if (card.dataset.recorded === "true") return;
    const solution = card.querySelector(".solution");
    const result = card.querySelector(".result-badge");
    const response = responseFromCard(card, question);
    const durationSeconds = (Date.now() - Number(card.dataset.startedAt || Date.now())) / 1000;
    let correct = null;
    let status = "reviewed";
    solution.hidden = false;

    if (isAutoGradable(question)) {
      const selected = Array.isArray(response) ? response.map(String).sort() : [];
      const expected = question.correctOptionKeys.map(String).sort();
      correct = selected.length === expected.length && selected.every((value, index) => value === expected[index]);
      status = correct ? "correct" : "needs_review";
      result.textContent = selected.length
        ? (correct ? "答對" : "答錯 · 正解 " + expected.join("、"))
        : "未作答 · 正解 " + expected.join("、");
      result.className = "result-badge " + (correct ? "correct" : "wrong");
      card.querySelectorAll(".answer-input input").forEach((input) => { input.disabled = true; });
    } else if (OBJECTIVE_TYPES.has(question.type)) {
      status = "ungradable";
      result.textContent = "原題無可驗證答案 · 不列入自動分數";
      result.className = "result-badge neutral";
      card.querySelectorAll(".answer-input input").forEach((input) => { input.disabled = true; });
    } else {
      status = "self_review_pending";
      result.textContent = "請對照得分點自評";
      result.className = "result-badge neutral";
    }

    const attempt = recordAttempt(question, {
      selectedAnswer: response,
      correct,
      durationSeconds,
      status,
      sprintMode,
      context: sprintMode ? "timed" : state.practiceMode,
    });
    card.dataset.recorded = "true";
    card.dataset.attemptNumber = String(attempt.attemptNumber);

    if (!OBJECTIVE_TYPES.has(question.type)) {
      setupWrittenReview(card, question, attempt.attemptNumber);
    }
    setupFamiliarity(card, question, attempt.attemptNumber);
    const checkButton = card.querySelector(".check-answer");
    checkButton.disabled = true;
    checkButton.textContent = "已記錄本次作答";
    card.querySelector(".answer-hint").textContent = "第 " + String(attempt.attemptNumber) + " 次 · " + String(attempt.durationSeconds) + " 秒";
    saveState();
    solution.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function hasResponse(response) {
    return Array.isArray(response) ? response.length > 0 : String(response || "").trim().length > 0;
  }

  function finalizeSprintAnswer(card, question, { showConfirmation = false } = {}) {
    if (!card || card.dataset.recorded === "true") return Boolean(sprint.results[question.id]);
    const response = responseFromCard(card, question);
    if (!hasResponse(response)) return false;
    const durationSeconds = (Date.now() - Number(card.dataset.startedAt || Date.now())) / 1000;
    let correct = null;
    let status = "self_review_pending";
    const autoGradable = isAutoGradable(question);

    if (autoGradable) {
      const selected = response.map(String).sort();
      const expected = question.correctOptionKeys.map(String).sort();
      correct = selected.length === expected.length && selected.every((value, index) => value === expected[index]);
      status = correct ? "correct" : "needs_review";
    } else if (OBJECTIVE_TYPES.has(question.type)) {
      status = "ungradable";
    }

    const attempt = recordAttempt(question, {
      selectedAnswer: response,
      correct,
      durationSeconds,
      status,
      sprintMode: true,
      context: "timed",
    });
    sprint.results[question.id] = {
      attemptNumber: attempt.attemptNumber,
      correct,
      status,
      autoGradable,
    };
    card.dataset.recorded = "true";
    card.dataset.attemptNumber = String(attempt.attemptNumber);
    card.querySelectorAll(".answer-input input, .answer-input textarea").forEach((input) => { input.disabled = true; });
    const button = card.querySelector(".check-answer");
    button.disabled = true;
    button.textContent = "已儲存";
    card.querySelector(".answer-hint").textContent = showConfirmation
      ? "已儲存；模考結束後統一顯示分數"
      : "本題已自動儲存";
    saveState();
    return true;
  }

  function setupWrittenReview(card, question, attemptNumber) {
    const review = card.querySelector(".self-review");
    const reviewItems = card.querySelector(".self-review-items");
    const result = card.querySelector(".result-badge");
    review.hidden = false;
    const points = question.keyPoints.length ? question.keyPoints : ["答案有回應題意", "論述結構清楚"];
    points.forEach((point, index) => {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = String(index);
      label.append(checkbox, document.createTextNode(point));
      reviewItems.append(label);
    });
    const button = card.querySelector(".mark-reviewed");
    button.onclick = () => {
      const total = reviewItems.querySelectorAll("input").length;
      const checked = reviewItems.querySelectorAll("input:checked").length;
      const passed = checked >= Math.ceil(total * 0.7);
      const status = passed ? "correct" : "needs_review";
      updateAttemptEvaluation(question.id, attemptNumber, { correct: passed, status, score: String(checked) + "/" + String(total) });
      result.textContent = "自評 " + String(checked) + "/" + String(total) + " · " + (passed ? "達到得分點" : "待複習");
      result.className = "result-badge " + (passed ? "correct" : "wrong");
      button.disabled = true;
      button.textContent = "已完成自評";
      refreshReviewPlan(card, state.answered[question.id]);
    };
  }

  function setupFamiliarity(card, question, attemptNumber) {
    const panel = card.querySelector(".familiarity");
    panel.hidden = false;
    panel.querySelectorAll("[data-familiarity]").forEach((button) => {
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        const familiarity = button.dataset.familiarity;
        const summary = applyFamiliarity(question.id, attemptNumber, familiarity);
        panel.querySelectorAll("[data-familiarity]").forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        refreshReviewPlan(card, summary);
      });
    });
    refreshReviewPlan(card, state.answered[question.id]);
  }

  function refreshReviewPlan(card, summary) {
    const target = card.querySelector(".review-plan");
    if (!target || !summary) return;
    const familiarity = summary.familiarity ? FAMILIARITY_LABELS[summary.familiarity] : "尚未評估";
    target.textContent = "自評：" + familiarity
      + " · 系統掌握：" + MASTERY_LABELS[summary.mastery || 0]
      + " · 下次複習：" + formatReviewDate(summary.nextReviewAt)
      + "。掌握需至少 2 次答對；第 3 次且選「完全掌握」才完成。";
  }

  function learningSummaryText(summary) {
    return "已練 " + String(summary.attemptCount || 1)
      + " 次 · " + MASTERY_LABELS[summary.mastery || 0]
      + " · 下次 " + formatReviewDate(summary.nextReviewAt);
  }

  function formatReviewDate(value) {
    if (!value) return "待安排";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "待安排";
    return date.toLocaleDateString("zh-TW", { month: "numeric", day: "numeric" });
  }

  function tag(text, extra = "") {
    const item = document.createElement("span");
    item.className = ("tag " + extra).trim();
    item.textContent = text;
    return item;
  }

  function updateStats() {
    const answeredIds = Object.keys(state.answered).filter((id) => allQuestions.some((question) => question.id === id));
    const answered = answeredIds.length;
    const needsReview = answeredIds.filter((id) => {
      const summary = state.answered[id];
      const question = allQuestions.find((item) => item.id === id);
      return summary.status === "needs_review" || Number(summary.mastery || 0) < 1 || (question && isDue(question));
    }).length;
    const bookmarked = state.bookmarked.filter((id) => allQuestions.some((question) => question.id === id)).length;
    const progress = allQuestions.length ? Math.round((answered / allQuestions.length) * 100) : 0;
    setText("#hero-question-count", allQuestions.length || "—");
    setText("#hero-year-count", exams.length || "—");
    setText("#hero-topic-count", new Set(allQuestions.map((question) => question.topic)).size || "—");
    setText("#hero-progress", String(progress) + "%");
    setText("#dashboard-progress", String(progress) + "%");
    setText("#answered-count", answered);
    setText("#wrong-count", needsReview);
    setText("#bookmarked-count", bookmarked);
    document.querySelector("#progress-ring").style.setProperty("--progress", progress);
    const missingYears = payload.coverage?.missingAnswerYears || [];
    setText("#coverage-note", missingYears.length
      ? " 目前已完成 " + String(exams.length) + "/25 個年度逐題解析。"
      : " 已完成 25 個年度逐題解析。");
    renderRadar();
    renderCoachAdvice();
    updateModeButtons();
  }

  function renderRadar() {
    const counts = new Map();
    allQuestions.forEach((question) => {
      const entry = counts.get(question.topic) || { total: 0, pending: 0 };
      entry.total += 1;
      if (Number(state.answered[question.id]?.mastery || 0) < 2) entry.pending += 1;
      counts.set(question.topic, entry);
    });
    const rows = [...counts.entries()].sort((a, b) => b[1].total - a[1].total).slice(0, 12);
    const max = Math.max(1, ...rows.map(([, item]) => item.total));
    const target = document.querySelector("#topic-radar");
    target.replaceChildren();
    rows.forEach(([topic, item]) => {
      const row = document.createElement("div");
      row.className = "radar-row";
      const label = document.createElement("span");
      label.textContent = topic;
      const track = document.createElement("div");
      track.className = "radar-track";
      const fill = document.createElement("div");
      fill.className = "radar-fill";
      fill.style.width = String((item.total / max) * 100) + "%";
      const pending = document.createElement("div");
      pending.className = "radar-pending";
      pending.style.width = String((item.pending / item.total) * 100) + "%";
      fill.append(pending);
      track.append(fill);
      const count = document.createElement("b");
      count.textContent = String(item.total);
      row.append(label, track, count);
      target.append(row);
    });
  }

  function renderCoachAdvice() {
    const candidates = weakQuestions();
    const first = candidates[0];
    const advice = document.querySelector("#coach-advice");
    advice.replaceChildren();
    const strong = document.createElement("strong");
    strong.textContent = "下一站：" + (first?.topic || "核心觀念");
    const text = document.createElement("p");
    text.textContent = first
      ? "弱點分數最高的是「" + first.topic + "」。錯題、到期複習與低掌握題會優先排列。"
      : "先完成今天的 10 題任務，系統會依真實紀錄安排下一步。";
    advice.append(strong, text);
  }

  function renderSources() {
    const grid = document.querySelector("#source-grid");
    grid.replaceChildren();
    [...sources].sort((a, b) => b.year - a.year).forEach((source) => {
      const link = document.createElement("a");
      link.className = "source-card";
      link.href = source.sourceUrl;
      link.target = "_blank";
      link.rel = "noreferrer";
      const year = document.createElement("b");
      year.textContent = String(source.year) + " 學年度";
      const meta = document.createElement("span");
      meta.textContent = String(source.format).toUpperCase() + " · " + source.subject;
      const action = document.createElement("em");
      action.textContent = "開啟官方試題";
      link.append(year, meta, action);
      grid.append(link);
    });
  }

  function switchView(view) {
    document.querySelectorAll("[data-panel]").forEach((panel) => { panel.hidden = panel.dataset.panel !== view; });
    document.querySelectorAll(".nav-tab").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === view));
    const notice = document.querySelector(".notice");
    window.scrollTo({ top: Math.max(0, notice.offsetTop - 80), behavior: "smooth" });
    if (view === "dashboard") updateStats();
  }

  function emptySprint() {
    return {
      questions: [],
      index: 0,
      durationSeconds: 1200,
      endsAt: 0,
      startedAt: 0,
      timer: null,
      cards: new Map(),
      results: {},
      responses: {},
      questionStartedAt: {},
      finished: false,
      returnMode: "year",
    };
  }

  function startSprint(pool) {
    if (!pool.length) {
      showEmptyDataMessage();
      return;
    }
    clearInterval(sprint.timer);
    const returnMode = state.practiceMode;
    sprint = emptySprint();
    sprint.returnMode = returnMode;
    sprint.questions = shuffle([...pool]).slice(0, Math.min(10, pool.length));
    sprint.startedAt = Date.now();
    sprint.endsAt = sprint.startedAt + sprint.durationSeconds * 1000;
    sprint.timer = setInterval(tickSprint, 500);
    document.querySelector("#sprint-dialog").showModal();
    renderSprintQuestion();
    tickSprint();
  }

  function tickSprint() {
    if (sprint.finished) return;
    const remaining = Math.max(0, Math.ceil((sprint.endsAt - Date.now()) / 1000));
    updateSprintStatus(remaining);
    if (remaining <= 0) finishSprint(true);
  }

  function renderSprintQuestion() {
    if (!sprint.questions.length || sprint.finished) return;
    const question = sprint.questions[sprint.index];
    const target = document.querySelector("#sprint-content");
    if (!sprint.cards.has(question.id)) {
      sprint.cards.set(question.id, renderQuestionCard(question, { sprintMode: true }));
    }
    target.replaceChildren(sprint.cards.get(question.id));
    document.querySelector("#sprint-prev").disabled = sprint.index === 0;
    document.querySelector("#sprint-next").textContent = sprint.index === sprint.questions.length - 1 ? "完成衝刺" : "下一題";
    updateSprintStatus(Math.max(0, Math.ceil((sprint.endsAt - Date.now()) / 1000)));
  }

  function updateSprintStatus(secondsLeft) {
    const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const seconds = String(secondsLeft % 60).padStart(2, "0");
    setText("#sprint-counter", String(sprint.index + 1) + " / " + String(sprint.questions.length));
    setText("#sprint-timer", minutes + ":" + seconds);
  }

  function finishSprint(timedOut = false) {
    if (sprint.finished) return;
    const currentQuestion = sprint.questions[sprint.index];
    const currentCard = currentQuestion ? sprint.cards.get(currentQuestion.id) : null;
    if (currentQuestion && currentCard) finalizeSprintAnswer(currentCard, currentQuestion);
    sprint.finished = true;
    clearInterval(sprint.timer);
    const results = Object.values(sprint.results);
    const completed = results.length;
    const correct = results.filter((result) => result.autoGradable && result.correct === true).length;
    const wrong = results.filter((result) => result.autoGradable && result.correct === false).length;
    const awaitingReview = results.filter((result) => !result.autoGradable).length;
    const gradableTotal = sprint.questions.filter(isAutoGradable).length;
    const score = gradableTotal ? Math.round((correct / gradableTotal) * 100) : null;
    const elapsedSeconds = Math.min(sprint.durationSeconds, Math.round((Date.now() - sprint.startedAt) / 1000));
    const summaryRecord = {
      timestamp: new Date().toISOString(),
      questionIds: sprint.questions.map((question) => question.id),
      completed,
      correct,
      wrong,
      awaitingReview,
      gradableTotal,
      score,
      elapsedSeconds,
      timedOut,
    };
    state.sprintHistory = [...state.sprintHistory, summaryRecord].slice(-50);
    saveState();

    const content = document.querySelector("#sprint-content");
    content.replaceChildren();
    const summary = document.createElement("div");
    summary.className = "sprint-summary";
    const eyebrow = document.createElement("p");
    eyebrow.className = "section-label";
    eyebrow.textContent = timedOut ? "TIME IS UP" : "SPRINT COMPLETE";
    const heading = document.createElement("h3");
    heading.textContent = score === null ? "本輪無可自動評分題" : "自動評分 " + String(score) + " 分";
    const metrics = document.createElement("div");
    metrics.className = "sprint-metrics";
    [
      ["完成", String(completed) + "/" + String(sprint.questions.length)],
      ["答對", String(correct)],
      ["答錯", String(wrong)],
      ["待自評", String(awaitingReview)],
    ].forEach(([label, value]) => {
      const item = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = value;
      const span = document.createElement("span");
      span.textContent = label;
      item.append(strong, span);
      metrics.append(item);
    });
    const copy = document.createElement("p");
    copy.textContent = "分數只計 " + String(gradableTotal) + " 題可自動批改題；申論與原題瑕疵不假裝精準計分。未作答題視為未得分。";
    summary.append(eyebrow, heading, metrics, copy);
    content.append(summary);
    document.querySelector("#sprint-prev").disabled = true;
    document.querySelector("#sprint-next").textContent = "關閉";
  }

  function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = String(value);
  }

  function showEmptyDataMessage() {
    switchView("practice");
    els.empty.hidden = false;
    els.empty.querySelector("h3").textContent = "題庫資料尚未載入";
    els.empty.querySelector("p").textContent = "請重新整理頁面；若仍為空白，代表資料檔尚未完成建置。";
    els.empty.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function shuffle(array) {
    for (let index = array.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [array[index], array[swap]] = [array[swap], array[index]];
    }
    return array;
  }

  function debounce(fn, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  function downloadStateBackup(reason = "manual") {
    const envelope = {
      format: "ntnu-study-lab-progress-backup",
      storageKey: STORAGE_KEY,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      reason,
      data: state,
    };
    const blob = new Blob([JSON.stringify(envelope, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ntnu-study-progress-" + localDateKey() + ".json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function saveRecoverySnapshot(reason) {
    localStorage.setItem(RECOVERY_KEY, JSON.stringify({
      reason,
      savedAt: new Date().toISOString(),
      data: state,
    }));
  }

  async function importStateFile(file) {
    try {
      const parsed = JSON.parse(await file.text());
      if (!isPlainObject(parsed)
        || parsed.storageKey !== STORAGE_KEY
        || parsed.format !== "ntnu-study-lab-progress-backup"
        || !isPlainObject(parsed.data)
        || !isPlainObject(parsed.data.answered)
        || !isPlainObject(parsed.data.attempts)
        || !Array.isArray(parsed.data.bookmarked)) {
        throw new Error("備份格式或 storage key 不符");
      }
      saveRecoverySnapshot("before-import");
      downloadStateBackup("before-import");
      state = migrateState(parsed.data);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.alert("匯入成功；頁面將重新載入。匯入前的現況已自動下載備份。");
      window.location.reload();
    } catch (error) {
      console.warn("匯入失敗", error);
      window.alert("無法匯入：檔案不是本系統匯出的有效學習紀錄。");
    }
  }

  function bindEvents() {
    [els.year, els.topic, els.type, els.unanswered, els.bookmarked].forEach((element) => element.addEventListener("change", syncFilters));
    els.search.addEventListener("input", debounce(syncFilters, 160));
    els.loadMore.addEventListener("click", () => { visibleLimit += 10; renderQuestionList(); });
    document.querySelector("#reset-filters").addEventListener("click", () => {
      resetFilterControls();
      state.practiceMode = "year";
      saveState();
      applyFilters();
    });
    document.querySelector("#random-question").addEventListener("click", () => activateMode("random"));
    document.querySelectorAll(".mode-card").forEach((button) => {
      button.addEventListener("click", () => activateMode(button.dataset.mode));
    });
    document.querySelector("#export-progress").addEventListener("click", () => downloadStateBackup("manual"));
    document.querySelector("#import-progress").addEventListener("click", () => {
      document.querySelector("#import-progress-file").click();
    });
    document.querySelector("#import-progress-file").addEventListener("change", (event) => {
      const file = event.currentTarget.files?.[0];
      if (file) importStateFile(file);
      event.currentTarget.value = "";
    });
    document.querySelector("#clear-progress").addEventListener("click", () => {
      if (!window.confirm("清除前會下載備份，並在瀏覽器保留一份 recovery 快照。要繼續嗎？")) return;
      saveRecoverySnapshot("before-clear");
      downloadStateBackup("before-clear");
      if (!window.confirm("復原快照已保留、下載已開始。確定清除作答紀錄、草稿與收藏？")) return;
      state.answered = {};
      state.attempts = {};
      state.bookmarked = [];
      state.drafts = {};
      state.daily = { date: "", questionIds: [], completedIds: [] };
      state.sprintHistory = [];
      ensureDailyTask();
      saveState();
      applyFilters();
    });
    document.querySelector("#theme-toggle").addEventListener("click", () => setTheme(state.theme === "light" ? "dark" : "light"));
    document.querySelector("#notice-close").addEventListener("click", (event) => { event.currentTarget.closest(".notice").hidden = true; });
    document.querySelectorAll(".nav-tab").forEach((tab) => tab.addEventListener("click", () => switchView(tab.dataset.view)));
    document.querySelector("#daily-sprint").addEventListener("click", () => activateMode("daily"));
    document.querySelector("#resume-button").addEventListener("click", () => {
      const resumeQuestion = allQuestions.find((question) => question.id === state.lastQuestionId)
        || allQuestions.find(isDue)
        || allQuestions.find((question) => !state.answered[question.id]);
      if (!resumeQuestion) return switchView("dashboard");
      state.practiceMode = "random";
      state.randomQuestionId = resumeQuestion.id;
      resetFilterControls();
      collectFilters();
      saveState();
      applyFilters();
      setTimeout(() => {
        const card = document.querySelector("[data-question-id='" + resumeQuestion.id + "']");
        (card || els.list).scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    });
    document.querySelector("#sprint-prev").addEventListener("click", () => {
      if (sprint.finished) return;
      if (sprint.index > 0) {
        const question = sprint.questions[sprint.index];
        finalizeSprintAnswer(sprint.cards.get(question.id), question);
        sprint.index -= 1;
        renderSprintQuestion();
      }
    });
    document.querySelector("#sprint-next").addEventListener("click", () => {
      if (sprint.finished) {
        document.querySelector("#sprint-dialog").close();
      } else if (sprint.index < sprint.questions.length - 1) {
        const question = sprint.questions[sprint.index];
        finalizeSprintAnswer(sprint.cards.get(question.id), question);
        sprint.index += 1;
        renderSprintQuestion();
      } else {
        finishSprint(false);
      }
    });
    document.querySelector("#sprint-dialog").addEventListener("close", () => {
      clearInterval(sprint.timer);
      updateModeButtons(sprint.returnMode || state.practiceMode);
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && document.querySelector("#sprint-dialog").open && !sprint.finished) tickSprint();
    });
  }

  ensureDailyTask();
  populateFilters();
  bindEvents();
  renderSources();
  setTheme(state.theme);
  applyFilters();
  updateStats();
})();
