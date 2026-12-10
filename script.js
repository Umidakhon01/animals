// =====================================================
// script.js — saytning barcha mantig'i
// Har bir funksiya bitta vazifani bajaradi va sahifadagi
// bitta blokni (id orqali) to'ldiradi.
// =====================================================


// ---------- 1. Ballarni saqlash (localStorage) ----------
// localStorage — brauzer xotirasi. Sahifa yopilsa ham ma'lumot saqlanib qoladi.
const STORAGE_KEY = "animalsCourse";

// Saqlangan natijalarni o'qish. Hech narsa bo'lmasa — bo'sh obyekt.
function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { name: "", scores: {} };
  } catch (e) {
    return { name: "", scores: {} };
  }
}

// Natijani saqlash. Faqat eng yaxshi natija yoziladi.
function saveScore(key, points) {
  const data = getProgress();
  const old = data.scores[key] || 0;
  if (points > old) {
    data.scores[key] = points;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) { /* xotira yopiq bo'lsa, shunchaki saqlanmaydi */ }
}

// Barcha ballar yig'indisi
function totalScore() {
  const scores = getProgress().scores;
  let sum = 0;
  for (const key in scores) {
    sum += scores[key];
  }
  return sum;
}


// ---------- 2. Talaffuz (Web Speech API) ----------
// Brauzerning o'zi so'zni ingliz tilida o'qib beradi, audio fayl kerak emas.
function speak(text) {
  if (!("speechSynthesis" in window)) {
    alertBox("Bu brauzerda ovoz funksiyasi yo'q.");
    return;
  }
  window.speechSynthesis.cancel();              // oldingi ovozni to'xtatamiz
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "en-GB";                         // britancha talaffuz
  voice.rate = 0.85;                            // bolalar uchun sekinroq
  window.speechSynthesis.speak(voice);
}

// Kichik xabar oynasi (alert o'rniga)
function alertBox(message) {
  const box = document.createElement("div");
  box.className = "toast";
  box.textContent = message;
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 2500);
}


// ---------- 3. Yordamchi funksiya: massivni aralashtirish ----------
// Savollar va kartochkalar har safar boshqa tartibda chiqishi uchun.
function shuffle(array) {
  const copy = array.slice();                   // asl massiv o'zgarmasin
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// ---------- 4. Bosh sahifa ----------
function renderHome() {
  const data = getProgress();
  const nameInput = document.getElementById("studentName");
  const hello = document.getElementById("hello");

  // Ism avval kiritilgan bo'lsa, salomlashamiz
  function showHello() {
    const name = getProgress().name;
    hello.textContent = name ? "Hello, " + name + "! 👋" : "Hello! What is your name?";
  }
  nameInput.value = data.name;
  showHello();

  document.getElementById("saveName").addEventListener("click", () => {
    const d = getProgress();
    d.name = nameInput.value.trim();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); } catch (e) {}
    showHello();
  });

  // Har bir modul kartochkasida uning balini ko'rsatamiz.
  // Masalan, data-score="m2" bo'lsa, "m2" bilan boshlanadigan barcha ballar qo'shiladi.
  document.querySelectorAll("[data-score]").forEach((el) => {
    const prefix = el.getAttribute("data-score");
    let sum = 0;
    for (const key in data.scores) {
      if (key.startsWith(prefix)) sum += data.scores[key];
    }
    el.textContent = sum + " ball";
  });
  document.getElementById("total").textContent = totalScore();
}


// ---------- 5. Flashcard'lar ----------
// Kartochka bosilsa tarjima chiqadi, 🔊 tugmasi so'zni o'qiydi.
function renderFlashcards(containerId, words) {
  const box = document.getElementById(containerId);
  words.forEach((w) => {
    const card = document.createElement("div");
    card.className = "flashcard";
    card.innerHTML =
      '<div class="pic">' + w.pic + "</div>" +
      '<div class="word">' + w.en + "</div>" +
      '<div class="ipa">' + w.ipa + "</div>" +
      '<div class="tr">' + w.uz + "</div>" +
      '<button class="sound" aria-label="Listen">🔊</button>';

    // Kartochkani bosish — tarjimani ko'rsatish yoki yashirish
    card.addEventListener("click", () => card.classList.toggle("open"));

    // Ovoz tugmasi bosilganda kartochka ochilmasin, faqat so'z o'qilsin
    card.querySelector(".sound").addEventListener("click", (event) => {
      event.stopPropagation();
      speak(w.en);
    });
    box.appendChild(card);
  });
}


// ---------- 6. Ko'p tanlovli savollar (umumiy funksiya) ----------
// Bitta funksiya bir nechta o'yinda ishlatiladi:
// "Sort the animals", "Guess the animal", "Where does it live?", True/False.
// questions: [{ q, options, answer, hint? }], scoreKey: natija qayerga saqlanadi
function choiceGame(containerId, questions, scoreKey) {
  const box = document.getElementById(containerId);
  const list = shuffle(questions);
  let index = 0;      // hozirgi savol raqami
  let correct = 0;    // to'g'ri javoblar soni

  function showQuestion() {
    const item = list[index];
    box.innerHTML =
      '<p class="counter">' + (index + 1) + " / " + list.length + "</p>" +
      '<p class="question">' + item.q + "</p>" +
      '<div class="options"></div>' +
      '<p class="feedback"></p>';

    const optionsBox = box.querySelector(".options");
    shuffle(item.options).forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.textContent = opt;
      btn.addEventListener("click", () => checkAnswer(btn, opt, item));
      optionsBox.appendChild(btn);
    });
  }

  function checkAnswer(btn, chosen, item) {
    // Javob berilgach, boshqa tugmalarni bosib bo'lmaydi
    box.querySelectorAll(".option").forEach((b) => {
      b.disabled = true;
      if (b.textContent === item.answer) b.classList.add("right");
    });

    const feedback = box.querySelector(".feedback");
    if (chosen === item.answer) {
      correct++;
      feedback.textContent = "✅ Correct! " + (item.hint || "");
    } else {
      btn.classList.add("wrong");
      feedback.textContent = "❌ Not quite. " + (item.hint || "To'g'ri javob: " + item.answer);
    }

    // "Next" tugmasi
    const next = document.createElement("button");
    next.className = "btn";
    next.textContent = index < list.length - 1 ? "Next ➜" : "Finish";
    next.addEventListener("click", () => {
      index++;
      if (index < list.length) showQuestion();
      else showResult();
    });
    box.appendChild(next);
  }

  function showResult() {
    const points = correct * 10;               // har to'g'ri javob — 10 ball
    saveScore(scoreKey, points);
    box.innerHTML =
      '<p class="result">Your score: ' + correct + " / " + list.length + "</p>" +
      '<p class="muted">+' + points + " ball saqlandi</p>";
    const again = document.createElement("button");
    again.className = "btn";
    again.textContent = "Play again ↻";
    again.addEventListener("click", () => choiceGame(containerId, questions, scoreKey));
    box.appendChild(again);
  }

  showQuestion();
}


// ---------- 7. "Sort the animals" (1-modul) ----------
// Har bir hayvon uchun savol yasaymiz: wild yoki domestic?
function sortGame(containerId, words) {
  const questions = words.map((w) => ({
    q: w.pic + " " + w.en + " — wild or domestic?",
    options: ["wild", "domestic"],
    answer: w.group,
    hint: "It is a " + w.group + " animal."
  }));
  choiceGame(containerId, questions, "m1_sort");
}


// ---------- 8. "Fill the gaps" (2-modul) ----------
// O'quvchi pastdagi so'zni bosadi, keyin bo'sh joyni bosadi — so'z o'sha yerga tushadi.
// (Drag-and-drop telefonlarda yaxshi ishlamaydi, shuning uchun "bosib qo'yish" usuli tanlandi.)
function fillGaps(containerId, items) {
  const box = document.getElementById(containerId);
  let selectedWord = null;

  // Gaplar
  let html = '<div class="gaps">';
  items.forEach((item, i) => {
    const parts = item.text.split("___");
    html += '<p class="gap-line">' + parts[0] +
      '<span class="gap" data-index="' + i + '">?</span>' + parts[1] + "</p>";
  });
  html += '</div><div class="bank"></div><button class="btn check">Check</button><p class="feedback"></p>';
  box.innerHTML = html;

  // So'zlar banki (aralashtirilgan)
  const bank = box.querySelector(".bank");
  shuffle(items.map((i) => i.answer)).forEach((word) => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = word;
    chip.addEventListener("click", () => {
      box.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      selectedWord = word;
    });
    bank.appendChild(chip);
  });

  // Bo'sh joyni bosish — tanlangan so'zni qo'yish
  box.querySelectorAll(".gap").forEach((gap) => {
    gap.addEventListener("click", () => {
      if (selectedWord) {
        gap.textContent = selectedWord;
        gap.classList.remove("right", "wrong");
      }
    });
  });

  // Tekshirish
  box.querySelector(".check").addEventListener("click", () => {
    let correct = 0;
    box.querySelectorAll(".gap").forEach((gap) => {
      const answer = items[gap.getAttribute("data-index")].answer;
      if (gap.textContent === answer) {
        gap.classList.add("right");
        correct++;
      } else {
        gap.classList.add("wrong");
      }
    });
    box.querySelector(".feedback").textContent =
      correct === items.length ? "✅ Excellent! All correct!" : "Correct: " + correct + " / " + items.length + ". Qizil joylarni tuzating.";
    saveScore("m2_gaps", correct * 10);
  });
}


// ---------- 9. "Memory game" (2-modul) ----------
// 12 ta yopiq kartochka. Ikkitasini ochib, juftini topish kerak.
function memoryGame(containerId, pairs) {
  const box = document.getElementById(containerId);
  box.innerHTML = '<p class="muted">Moves: <b class="moves">0</b></p><div class="memory"></div>';
  const grid = box.querySelector(".memory");

  // Har bir juftdan ikkita kartochka yasaymiz, ularni "id" bog'laydi
  let cards = [];
  pairs.forEach((p, i) => {
    cards.push({ id: i, text: p.a });
    cards.push({ id: i, text: p.b });
  });
  cards = shuffle(cards);

  let opened = [];    // hozir ochiq turgan kartochkalar (ko'pi bilan 2 ta)
  let moves = 0;
  let found = 0;

  cards.forEach((c) => {
    const el = document.createElement("button");
    el.className = "mem";
    el.dataset.id = c.id;
    el.innerHTML = '<span class="back">?</span><span class="face">' + c.text + "</span>";
    el.addEventListener("click", () => {
      if (opened.length === 2 || el.classList.contains("show")) return;
      el.classList.add("show");
      opened.push(el);

      if (opened.length === 2) {
        moves++;
        box.querySelector(".moves").textContent = moves;
        const [a, b] = opened;
        if (a.dataset.id === b.dataset.id) {
          // Juft topildi
          a.classList.add("done");
          b.classList.add("done");
          opened = [];
          found++;
          if (found === pairs.length) {
            // Kam urinish — ko'p ball
            const points = Math.max(20, 60 - (moves - pairs.length) * 5);
            saveScore("m2_memory", points);
            alertBox("🎉 Well done! " + moves + " moves, +" + points + " ball");
          }
        } else {
          // Juft emas — 0,8 soniyadan keyin yopamiz
          setTimeout(() => {
            a.classList.remove("show");
            b.classList.remove("show");
            opened = [];
          }, 800);
        }
      }
    });
    grid.appendChild(el);
  });
}


// ---------- 10. Matnni chiqarish (4-modul) ----------
function renderReading(containerId, paragraphs) {
  const box = document.getElementById(containerId);
  paragraphs.forEach((t) => {
    const p = document.createElement("p");
    p.className = "reading";
    p.textContent = t;
    box.appendChild(p);
  });
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = "🔊 Listen to the text";
  btn.addEventListener("click", () => speak(paragraphs.join(" ")));
  box.appendChild(btn);
}


// ---------- 11. Yakuniy test ----------
function runQuiz(containerId) {
  choiceGame(containerId, QUIZ, "quiz");
}
