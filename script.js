
"use strict";

// ==========================================
// LEXIFLOW 2.0 - VOCABULARY LEARNING APP
// ==========================================

const $ = id => document.getElementById(id);

const vocabulary = [
  {
    word: "serendipity",
    pronunciation: "/ˌser.ənˈdɪp.ə.ti/",
    type: "noun",
    definition: "The discovery of something valuable or pleasant by chance.",
    example: "Finding the little bookshop was pure serendipity.",
    synonyms: ["chance", "fortune", "luck", "discovery"]
  },
  {
    word: "resilient",
    pronunciation: "/rɪˈzɪl.i.ənt/",
    type: "adjective",
    definition: "Able to recover, adapt or continue after difficulties.",
    example: "The resilient team continued working towards its goal.",
    synonyms: ["strong", "adaptable", "determined", "tough"]
  },
  {
    word: "eloquent",
    pronunciation: "/ˈel.ə.kwənt/",
    type: "adjective",
    definition: "Fluent, clear and persuasive in speaking or writing.",
    example: "Her eloquent speech inspired the audience.",
    synonyms: ["articulate", "expressive", "fluent", "persuasive"]
  },
  {
    word: "curious",
    pronunciation: "/ˈkjʊə.ri.əs/",
    type: "adjective",
    definition: "Eager to learn, investigate or discover something.",
    example: "The curious student asked thoughtful questions.",
    synonyms: ["inquisitive", "interested", "eager", "questioning"]
  },
  {
    word: "magnificent",
    pronunciation: "/mæɡˈnɪf.ɪ.sənt/",
    type: "adjective",
    definition: "Extremely beautiful, impressive or outstanding.",
    example: "The magnificent mountain view was unforgettable.",
    synonyms: ["splendid", "grand", "impressive", "marvellous"]
  },
  {
    word: "innovative",
    pronunciation: "/ˈɪn.ə.veɪ.tɪv/",
    type: "adjective",
    definition: "Introducing new ideas, methods or creative solutions.",
    example: "The team designed an innovative learning application.",
    synonyms: ["inventive", "creative", "original", "modern"]
  },
  {
    word: "tranquil",
    pronunciation: "/ˈtræŋ.kwɪl/",
    type: "adjective",
    definition: "Peaceful, quiet and free from disturbance.",
    example: "They enjoyed a tranquil afternoon beside the lake.",
    synonyms: ["peaceful", "calm", "serene", "quiet"]
  },
  {
    word: "ambitious",
    pronunciation: "/æmˈbɪʃ.əs/",
    type: "adjective",
    definition: "Having a strong desire to achieve something important.",
    example: "She developed an ambitious plan for her project.",
    synonyms: ["determined", "driven", "aspiring", "motivated"]
  },
  {
    word: "vivid",
    pronunciation: "/ˈvɪv.ɪd/",
    type: "adjective",
    definition: "Producing powerful, clear images or impressions.",
    example: "He described his adventure in vivid detail.",
    synonyms: ["bright", "striking", "clear", "colourful"]
  },
  {
    word: "perseverance",
    pronunciation: "/ˌpɜː.sɪˈvɪə.rəns/",
    type: "noun",
    definition: "Continuing towards a goal despite difficulties.",
    example: "Her perseverance helped her complete the project.",
    synonyms: ["persistence", "determination", "dedication", "commitment"]
  },
  {
    word: "extraordinary",
    pronunciation: "/ɪkˈstrɔː.dɪ.nər.i/",
    type: "adjective",
    definition: "Very unusual, remarkable or far beyond ordinary.",
    example: "The museum contained an extraordinary collection.",
    synonyms: ["remarkable", "exceptional", "unusual", "amazing"]
  },
  {
    word: "compassion",
    pronunciation: "/kəmˈpæʃ.ən/",
    type: "noun",
    definition: "Concern for another person's difficulties and a desire to help.",
    example: "The volunteers showed compassion towards others.",
    synonyms: ["kindness", "care", "empathy", "sympathy"]
  },
  {
    word: "ingenious",
    pronunciation: "/ɪnˈdʒiː.ni.əs/",
    type: "adjective",
    definition: "Clever, original and inventive.",
    example: "The engineer developed an ingenious solution.",
    synonyms: ["clever", "inventive", "resourceful", "creative"]
  },
  {
    word: "harmony",
    pronunciation: "/ˈhɑː.mə.ni/",
    type: "noun",
    definition: "A pleasing combination or a state of agreement and peace.",
    example: "The instruments played together in harmony.",
    synonyms: ["agreement", "balance", "unity", "accord"]
  },
  {
    word: "adapt",
    pronunciation: "/əˈdæpt/",
    type: "verb",
    definition: "To change or adjust to new circumstances.",
    example: "Animals adapt to changes in their environment.",
    synonyms: ["adjust", "modify", "change", "accommodate"]
  },
  {
    word: "fascinating",
    pronunciation: "/ˈfæs.ɪ.neɪ.tɪŋ/",
    type: "adjective",
    definition: "Extremely interesting and able to attract attention.",
    example: "The documentary explored a fascinating discovery.",
    synonyms: ["captivating", "intriguing", "interesting", "engaging"]
  },
  {
    word: "optimistic",
    pronunciation: "/ˌɒp.tɪˈmɪs.tɪk/",
    type: "adjective",
    definition: "Expecting or focusing on positive possibilities.",
    example: "She remained optimistic about the future.",
    synonyms: ["hopeful", "positive", "confident", "encouraging"]
  },
  {
    word: "exploration",
    pronunciation: "/ˌek.spləˈreɪ.ʃən/",
    type: "noun",
    definition: "Investigating or travelling through something to discover more.",
    example: "Space exploration has expanded scientific knowledge.",
    synonyms: ["investigation", "discovery", "research", "study"]
  },
  {
    word: "authentic",
    pronunciation: "/ɔːˈθen.tɪk/",
    type: "adjective",
    definition: "Genuine, real or true to its original nature.",
    example: "The museum displayed authentic historical documents.",
    synonyms: ["genuine", "real", "original", "credible"]
  },
  {
    word: "meticulous",
    pronunciation: "/məˈtɪk.jə.ləs/",
    type: "adjective",
    definition: "Showing great attention to detail and accuracy.",
    example: "The artist was meticulous when creating the illustration.",
    synonyms: ["careful", "precise", "thorough", "detailed"]
  },
  {
    word: "ephemeral",
    pronunciation: "/ɪˈfem.ər.əl/",
    type: "adjective",
    definition: "Lasting for only a short time.",
    example: "The beauty of the sunset was ephemeral.",
    synonyms: ["temporary", "brief", "short-lived", "fleeting"]
  },
  {
    word: "contemplate",
    pronunciation: "/ˈkɒn.təm.pleɪt/",
    type: "verb",
    definition: "To think deeply and carefully about something.",
    example: "He took a moment to contemplate the question.",
    synonyms: ["consider", "reflect", "ponder", "think"]
  },
  {
    word: "eloquence",
    pronunciation: "/ˈel.ə.kwəns/",
    type: "noun",
    definition: "The quality of speaking or writing fluently and persuasively.",
    example: "The speaker's eloquence made the presentation memorable.",
    synonyms: ["fluency", "expression", "articulateness", "persuasion"]
  },
  {
    word: "intricate",
    pronunciation: "/ˈɪn.trɪ.kət/",
    type: "adjective",
    definition: "Containing many small details or complicated parts.",
    example: "The artist created an intricate pattern.",
    synonyms: ["complex", "detailed", "elaborate", "complicated"]
  },
  {
    word: "profound",
    pronunciation: "/prəˈfaʊnd/",
    type: "adjective",
    definition: "Having great depth, meaning or importance.",
    example: "The book had a profound effect on its readers.",
    synonyms: ["deep", "meaningful", "significant", "thoughtful"]
  },
  {
    word: "perspective",
    pronunciation: "/pəˈspek.tɪv/",
    type: "noun",
    definition: "A particular way of seeing or understanding something.",
    example: "Travelling gave her a different perspective.",
    synonyms: ["viewpoint", "outlook", "opinion", "approach"]
  },
  {
    word: "vibrant",
    pronunciation: "/ˈvaɪ.brənt/",
    type: "adjective",
    definition: "Full of energy, activity or bright colour.",
    example: "The city had a vibrant creative community.",
    synonyms: ["lively", "energetic", "bright", "dynamic"]
  },
  {
    word: "ingenious",
    pronunciation: "/ɪnˈdʒiː.ni.əs/",
    type: "adjective",
    definition: "Showing cleverness and originality.",
    example: "It was an ingenious way to solve the problem.",
    synonyms: ["clever", "inventive", "original", "resourceful"]
  },
  {
    word: "abundant",
    pronunciation: "/əˈbʌn.dənt/",
    type: "adjective",
    definition: "Existing in large quantities or more than enough.",
    example: "The forest had an abundant variety of wildlife.",
    synonyms: ["plentiful", "ample", "numerous", "rich"]
  },
  {
    word: "clarity",
    pronunciation: "/ˈklær.ə.ti/",
    type: "noun",
    definition: "The quality of being clear and easy to understand.",
    example: "The diagram brought clarity to the explanation.",
    synonyms: ["clearness", "precision", "understanding", "simplicity"]
  }
];

// ==========================================
// STORAGE
// ==========================================

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

let savedWords = readStorage("lexiflow2_saved", []);
let learnedWords = readStorage("lexiflow2_learned", []);
let quizStats = readStorage("lexiflow2_quiz", {
  completed: 0,
  best: 0
});

if (!Array.isArray(savedWords)) savedWords = [];
if (!Array.isArray(learnedWords)) learnedWords = [];

if (!quizStats || typeof quizStats !== "object") {
  quizStats = { completed: 0, best: 0 };
}

let currentWord = null;
let dailyWord = null;
let flashIndex = 0;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let searchRequest = 0;

function persist() {
  try {
    localStorage.setItem("lexiflow2_saved", JSON.stringify(savedWords));
    localStorage.setItem("lexiflow2_learned", JSON.stringify(learnedWords));
    localStorage.setItem("lexiflow2_quiz", JSON.stringify(quizStats));
  } catch (error) {
    showToast("Your browser could not save the latest changes.");
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function normalise(value) {
  return String(value || "").trim().toLowerCase();
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ==========================================
// NAVIGATION
// ==========================================

const pageLabels = {
  home: "DASHBOARD",
  explore: "WORD EXPLORER",
  flashcards: "FLASHCARDS",
  quiz: "VOCABULARY QUIZ",
  saved: "MY VOCABULARY"
};

function navigate(page) {
  const section = $(page);

  if (!section) return;

  document.querySelectorAll(".page").forEach(item => {
    item.classList.remove("active");
  });

  document.querySelectorAll(".nav").forEach(item => {
    item.classList.toggle("active", item.dataset.page === page);
  });

  section.classList.add("active");
  $("breadcrumb").textContent = pageLabels[page];

  if (page === "home") renderDashboard();
  if (page === "flashcards") renderFlashcard();
  if (page === "saved") renderCollection();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav[data-page]").forEach(button => {
  button.addEventListener("click", () => navigate(button.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => navigate(button.dataset.go));
});

// ==========================================
// STATISTICS
// ==========================================

function updateStats() {
  $("savedStat").textContent = savedWords.length;
  $("learnedStat").textContent = learnedWords.length;
  $("quizStat").textContent = quizStats.completed;
  $("bestStat").textContent = quizStats.completed
    ? `${quizStats.best}%`
    : "—";

  $("collectionCount").textContent =
    `${savedWords.length} WORD${savedWords.length === 1 ? "" : "S"}`;
}

// ==========================================
// DAILY WORD
// ==========================================

function getDailyWord() {
  const day = Math.floor(Date.now() / 86400000);
  return vocabulary[day % vocabulary.length];
}

function renderDaily() {
  dailyWord = getDailyWord();

  $("dailyWord").textContent = dailyWord.word;
  $("dailyPronunciation").textContent = dailyWord.pronunciation;
  $("dailyDefinition").textContent = dailyWord.definition;
  $("dailyExample").textContent = `"${dailyWord.example}"`;

  const saved = savedWords.some(item => item.word === dailyWord.word);

  $("dailySave").textContent = saved ? "♥" : "♡";
  $("dailySave").classList.toggle("saved", saved);
}

$("dailyExplore").addEventListener("click", () => {
  navigate("explore");
  displayWord(dailyWord);
});

$("dailySave").addEventListener("click", () => {
  saveWord(dailyWord);
  renderDaily();
});

$("dailySpeak").addEventListener("click", () => {
  speak(dailyWord.word);
});

// ==========================================
// WORD SEARCH
// ==========================================

$("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchWord();
});

document.querySelectorAll("[data-word]").forEach(button => {
  button.addEventListener("click", () => {
    $("wordInput").value = button.dataset.word;
    searchWord();
  });
});

async function searchWord() {
  const word = normalise($("wordInput").value);

  if (!word) {
    showToast("Please enter a word first.");
    $("wordInput").focus();
    return;
  }

  if (!/^[a-zA-Z'-]{1,40}$/.test(word)) {
    showToast("Please enter one English word.");
    return;
  }

  const requestNumber = ++searchRequest;

  $("wordResult").innerHTML =
    '<div class="loading">✦ Searching for your word...</div>';

  const localResult = vocabulary.find(item => item.word === word);

  if (localResult) {
    displayWord(localResult);
    return;
  }

  const savedResult = savedWords.find(item => item.word === word);

  if (savedResult) {
    displayWord(savedResult);
    return;
  }

  // Optional online dictionary lookup.
  try {
    const response = await fetch(
      "https://api.dictionaryapi.dev/api/v2/entries/en/" +
      encodeURIComponent(word)
    );

    if (requestNumber !== searchRequest) return;

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    const result = convertEntry(data[0]);

    if (!result) throw new Error("No definition available");

    displayWord(result);

  } catch (error) {
    if (requestNumber !== searchRequest) return;

    $("wordResult").innerHTML = `
      <div class="empty-state">
        <div class="empty-symbol">?</div>
        <h2>We couldn't find that word.</h2>
        <p>Check the spelling or try one of the suggested words.</p>
        <p style="margin-top:10px">The online dictionary may also be temporarily unavailable.</p>
      </div>
    `;
  }
}

function convertEntry(entry) {
  if (!entry) return null;

  const meanings = [];

  (entry.meanings || []).forEach(meaning => {
    (meaning.definitions || []).forEach(definition => {
      meanings.push({
        type: meaning.partOfSpeech || "word",
        definition: definition.definition || "",
        example: definition.example || ""
      });
    });
  });

  if (!meanings.length) return null;

  const synonyms = [
    ...new Set(
      (entry.meanings || []).flatMap(meaning => meaning.synonyms || [])
    )
  ].slice(0, 10);

  return {
    word: entry.word,
    pronunciation:
      entry.phonetic ||
      entry.phonetics?.find(item => item.text)?.text ||
      "Pronunciation unavailable",
    type: [...new Set(meanings.map(item => item.type))].join(" / "),
    definition: meanings[0].definition,
    example: meanings.find(item => item.example)?.example || "",
    synonyms,
    meanings
  };
}

// ==========================================
// WORD DETAILS
// ==========================================

function displayWord(word) {
  currentWord = {
    word: normalise(word.word),
    pronunciation: word.pronunciation || "Pronunciation unavailable",
    type: word.type || "word",
    definition: word.definition || "No definition available.",
    example: word.example || "",
    synonyms: Array.isArray(word.synonyms) ? word.synonyms : [],
    meanings: Array.isArray(word.meanings) ? word.meanings : []
  };

  const meanings = currentWord.meanings.length
    ? currentWord.meanings
    : [{
        type: currentWord.type,
        definition: currentWord.definition,
        example: currentWord.example
      }];

  const meaningHTML = meanings.slice(0, 8).map((item, index) => `
    <div class="meaning">
      <strong>${index + 1}.</strong>
      ${escapeHTML(item.definition)}
      ${item.example
        ? `<small>Example: "${escapeHTML(item.example)}"</small>`
        : ""}
    </div>
  `).join("");

  const synonymsHTML = currentWord.synonyms.length
    ? currentWord.synonyms.map(item =>
        `<span class="chip">${escapeHTML(item)}</span>`
      ).join("")
    : '<span class="chip">No synonyms available</span>';

  $("wordResult").innerHTML = `
    <article class="panel word-card">
      <div class="word-card-header">
        <div>
          <div class="word-title">${escapeHTML(currentWord.word)}</div>
          <div class="word-pronunciation">${escapeHTML(currentWord.pronunciation)}</div>
          <span class="word-type">${escapeHTML(currentWord.type)}</span>
        </div>

        <div class="word-buttons">
          <button id="speakResult">🔊 Listen</button>
          <button id="saveResult" class="${isSaved(currentWord.word) ? "saved" : ""}">
            ${isSaved(currentWord.word) ? "♥ Saved" : "♡ Save"}
          </button>
        </div>
      </div>

      <div class="word-section">
        <h3>DEFINITIONS</h3>
        ${meaningHTML}
      </div>

      <div class="word-section">
        <h3>SYNONYMS</h3>
        <div class="chips">${synonymsHTML}</div>
      </div>

      <div class="word-section">
        <h3>LEARNING TIP</h3>
        <p class="meaning">Try writing your own sentence using "${escapeHTML(currentWord.word)}". This can help you remember its meaning.</p>
      </div>
    </article>
  `;

  $("speakResult").addEventListener("click", () => {
    speak(currentWord.word);
  });

  $("saveResult").addEventListener("click", () => {
    saveWord(currentWord);
  });
}

function isSaved(word) {
  return savedWords.some(item => item.word === normalise(word));
}

// ==========================================
// SAVE AND REMOVE WORDS
// ==========================================

function saveWord(word) {
  if (!word || !word.word) return;

  const normalized = normalise(word.word);

  if (isSaved(normalized)) {
    showToast("This word is already in your collection.");
    return;
  }

  savedWords.unshift({
    word: normalized,
    pronunciation: word.pronunciation || "",
    type: word.type || "word",
    definition: word.definition || "No definition available.",
    example: word.example || "",
    synonyms: word.synonyms || [],
    meanings: word.meanings || []
  });

  persist();
  refreshApp();
  showToast(`"${normalized}" saved successfully!`);
}

function removeWord(word) {
  savedWords = savedWords.filter(item => item.word !== word);
  learnedWords = learnedWords.filter(item => item !== word);

  flashIndex = Math.min(
    flashIndex,
    Math.max(0, savedWords.length - 1)
  );

  persist();
  refreshApp();
  showToast("Word removed from your collection.");
}

function toggleLearned(word) {
  if (learnedWords.includes(word)) {
    learnedWords = learnedWords.filter(item => item !== word);
    showToast("Word marked as not learned.");
  } else {
    learnedWords.push(word);
    showToast("Word marked as learned!");
  }

  persist();
  refreshApp();
}

// ==========================================
// SPEECH
// ==========================================

function speak(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Speech is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-GB";
  utterance.rate = 0.85;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}

// ==========================================
// DASHBOARD
// ==========================================

function renderDashboard() {
  updateStats();
  renderDaily();

  const recent = savedWords.slice(0, 3);

  $("recentWords").innerHTML = recent.length
    ? recent.map(item => `
        <div class="recent-word" data-recent="${escapeHTML(item.word)}">
          <strong>${escapeHTML(item.word)}</strong>
          <small>${escapeHTML(item.type)}</small>
        </div>
      `).join("")
    : '<p class="empty-collection">No saved words yet. Start exploring to build your vocabulary.</p>';

  document.querySelectorAll("[data-recent]").forEach(button => {
    button.addEventListener("click", () => {
      const item = savedWords.find(
        word => word.word === button.dataset.recent
      );

      if (!item) return;

      navigate("explore");
      displayWord(item);
    });
  });
}

// ==========================================
// FLASHCARDS
// ==========================================

function renderFlashcard() {
  $("flashcard").classList.remove("flipped");

  if (!savedWords.length) {
    $("flashWord").textContent = "No saved words";
    $("flashPronunciation").textContent = "Explore and save some words";
    $("flashDefinition").textContent = "Your saved word definitions will appear here.";
    $("cardCounter").textContent = "CARD 0 / 0";
    $("cardProgressText").textContent = "No cards yet";
    $("cardProgress").style.width = "0%";
    $("previousCard").disabled = true;
    $("nextCard").disabled = true;
    return;
  }

  flashIndex = Math.min(flashIndex, savedWords.length - 1);

  const word = savedWords[flashIndex];

  $("flashWord").textContent = word.word;
  $("flashPronunciation").textContent =
    word.pronunciation || word.type;
  $("flashDefinition").textContent = word.definition;

  $("cardCounter").textContent =
    `CARD ${flashIndex + 1} / ${savedWords.length}`;

  $("cardProgressText").textContent =
    `${flashIndex + 1} of ${savedWords.length}`;

  $("cardProgress").style.width =
    `${((flashIndex + 1) / savedWords.length) * 100}%`;

  $("previousCard").disabled = flashIndex === 0;
  $("nextCard").disabled = savedWords.length < 2;
}

$("flashcard").addEventListener("click", () => {
  if (savedWords.length) {
    $("flashcard").classList.toggle("flipped");
  }
});

$("previousCard").addEventListener("click", () => {
  if (!savedWords.length) return;

  flashIndex = Math.max(0, flashIndex - 1);
  renderFlashcard();
});

$("nextCard").addEventListener("click", () => {
  if (!savedWords.length) return;

  flashIndex = (flashIndex + 1) % savedWords.length;
  renderFlashcard();
});

// ==========================================
// VOCABULARY QUIZ
// ==========================================

function quizPool() {
  const combined = [...vocabulary, ...savedWords];
  const unique = new Map();

  combined.forEach(item => {
    if (item.word && item.definition) {
      unique.set(normalise(item.word), item);
    }
  });

  return [...unique.values()];
}

$("startQuiz").addEventListener("click", startQuiz);

function startQuiz() {
  quizQuestions = shuffle(quizPool()).slice(0, 5);

  if (quizQuestions.length < 5) {
    showToast("There aren't enough words to start the quiz.");
    return;
  }

  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const question = quizQuestions[quizIndex];
  const wrong = shuffle(
    quizPool().filter(item => item.word !== question.word)
  ).slice(0, 3);

  const answers = shuffle([
    { word: question.word, correct: true },
    ...wrong.map(item => ({
      word: item.word,
      correct: false
    }))
  ]);

  quizAnswered = false;

  $("quizContainer").innerHTML = `
    <div class="quiz-meta">
      <span>QUESTION ${quizIndex + 1} OF ${quizQuestions.length}</span>
      <span>SCORE: ${quizScore}</span>
    </div>

    <div class="progress-track">
      <div style="width:${quizIndex / quizQuestions.length * 100}%"></div>
    </div>

    <p class="eyebrow" style="margin-top:28px">CHOOSE THE CORRECT WORD</p>
    <h2 class="quiz-question">${escapeHTML(question.definition)}</h2>

    <div class="quiz-options">
      ${answers.map((answer, index) => `
        <button class="quiz-option" data-answer="${escapeHTML(answer.word)}">
          <strong>${String.fromCharCode(65 + index)}.</strong>
          ${escapeHTML(answer.word)}
        </button>
      `).join("")}
    </div>

    <div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div>

    <div class="quiz-next">
      <button class="primary" id="quizNext" disabled>
        ${quizIndex === 4 ? "View results →" : "Next question →"}
      </button>
    </div>
  `;

  document.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
      answerQuestion(button.dataset.answer, question);
    });
  });

  $("quizNext").addEventListener("click", () => {
    quizIndex++;

    if (quizIndex < quizQuestions.length) {
      renderQuizQuestion();
    } else {
      finishQuiz();
    }
  });
}

function answerQuestion(answer, question) {
  if (quizAnswered) return;

  quizAnswered = true;

  const correct = answer === question.word;

  if (correct) quizScore++;

  document.querySelectorAll(".quiz-option").forEach(button => {
    button.disabled = true;

    if (button.dataset.answer === question.word) {
      button.classList.add("correct");
    } else if (button.dataset.answer === answer) {
      button.classList.add("incorrect");
    }
  });

  $("quizFeedback").textContent = correct
    ? "✓ Correct! Excellent work."
    : `Not quite. The correct answer is "${question.word}".`;

  $("quizFeedback").style.color = correct
    ? "var(--green)"
    : "var(--red)";

  $("quizNext").disabled = false;
}

function finishQuiz() {
  const percentage = Math.round(
    (quizScore / quizQuestions.length) * 100
  );

  quizStats.completed++;
  quizStats.best = Math.max(quizStats.best, percentage);

  persist();
  updateStats();

  let message = "Good effort! Keep practising and discover more words.";

  if (percentage === 100) {
    message = "Perfect score! You answered every question correctly.";
  } else if (percentage >= 60) {
    message = "Well done! Your vocabulary knowledge is growing.";
  }

  $("quizContainer").innerHTML = `
    <div class="quiz-result">
      <div class="quiz-icon">★</div>
      <p class="eyebrow">CHALLENGE COMPLETED</p>
      <h2>Your results</h2>
      <div class="result-score">${percentage}%</div>
      <p>You answered ${quizScore} out of ${quizQuestions.length} questions correctly.</p>
      <p>${message}</p>
      <button class="primary large" id="retryQuiz">Try again →</button>
    </div>
  `;

  $("retryQuiz").addEventListener("click", startQuiz);
}

// ==========================================
// SAVED VOCABULARY
// ==========================================

$("collectionSearch").addEventListener("input", renderCollection);

function renderCollection() {
  updateStats();

  const query = normalise($("collectionSearch").value);

  const filtered = savedWords.filter(item =>
    item.word.includes(query) ||
    item.definition.toLowerCase().includes(query)
  );

  if (!filtered.length) {
    $("collectionList").innerHTML = `
      <div class="empty-collection">
        ${savedWords.length
          ? "No words match your search."
          : "Your collection is empty.<br>Explore a word and save it to get started."}
      </div>
    `;
    return;
  }

  $("collectionList").innerHTML = filtered.map(item => {
    const learned = learnedWords.includes(item.word);

    return `
      <div class="collection-item">
        <div class="collection-letter">${escapeHTML(item.word.charAt(0).toUpperCase())}</div>

        <div class="collection-content">
          <strong>${escapeHTML(item.word)}</strong>
          <p>${escapeHTML(item.definition)}</p>
          <p>${learned ? "✓ Learned" : "Not marked as learned"}</p>
        </div>

        <div class="collection-actions">
          <button data-open="${escapeHTML(item.word)}">Explore</button>
          <button data-learn="${escapeHTML(item.word)}">
            ${learned ? "Learned ✓" : "Mark learned"}
          </button>
          <button class="remove" data-remove="${escapeHTML(item.word)}">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      const item = savedWords.find(
        word => word.word === button.dataset.open
      );

      if (!item) return;

      navigate("explore");
      displayWord(item);
    });
  });

  document.querySelectorAll("[data-learn]").forEach(button => {
    button.addEventListener("click", () => {
      toggleLearned(button.dataset.learn);
    });
  });

  document.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      removeWord(button.dataset.remove);
    });
  });
}

// ==========================================
// REFRESH AND START
// ==========================================

function refreshApp() {
  updateStats();
  renderDashboard();
  renderCollection();
  renderFlashcard();

  if (currentWord) {
    updateCurrentSaveButton();
  }
}

function updateCurrentSaveButton() {
  const button = $("saveResult");

  if (!button || !currentWord) return;

  const saved = isSaved(currentWord.word);

  button.textContent = saved ? "♥ Saved" : "♡ Save";
  button.classList.toggle("saved", saved);
}

function initialise() {
  // Remove invalid or duplicated stored entries.
  const unique = new Map();

  savedWords.forEach(item => {
    if (item && typeof item.word === "string" && item.word.trim()) {
      unique.set(normalise(item.word), item);
    }
  });

  savedWords = [...unique.values()];

  learnedWords = [...new Set(
    learnedWords.filter(word =>
      typeof word === "string" &&
      savedWords.some(item => item.word === word)
    )
  )];

  quizStats = {
    completed: Math.max(0, Number(quizStats.completed) || 0),
    best: Math.min(100, Math.max(0, Number(quizStats.best) || 0))
  };

  persist();
  renderDashboard();
  renderFlashcard();
  renderCollection();
}

initialise();
