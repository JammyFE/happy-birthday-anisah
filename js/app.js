const $ = (selector) => document.querySelector(selector);
const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createParticles() {
  const holder = $("#particles");
  for (let i = 0; i < 34; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 9}s`;
    particle.style.animationDuration = `${7 + Math.random() * 8}s`;
    holder.appendChild(particle);
  }
}

$("#enterBtn").addEventListener("click", () => {
  currentQuestion = 0;
  renderQuestion();
  showScreen("investigation");
});

let currentQuestion = 0;
let answeredCorrectly = false;

function renderQuestion() {
  const item = birthdayContent.questions[currentQuestion];
  $("#questionText").textContent = item.question;
  $("#progressLabel").textContent = item.title;
  $("#progressBar").style.width = `${((currentQuestion + 1) / birthdayContent.questions.length) * 100}%`;
  $("#answerFeedback").textContent = "";
  $("#continueBtn").classList.add("hidden");
  answeredCorrectly = false;

  const choices = $("#answerChoices");
  choices.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index, button));
    choices.appendChild(button);
  });
}

function selectAnswer(index, selectedButton) {
  if (answeredCorrectly) return;
  const item = birthdayContent.questions[currentQuestion];
  const allButtons = [...$("#answerChoices").querySelectorAll("button")];

  if (index === item.correctAnswer) {
    answeredCorrectly = true;
    selectedButton.classList.add("correct");
    allButtons.forEach(button => button.disabled = true);
    $("#answerFeedback").textContent = item.feedback;
    $("#continueBtn").classList.remove("hidden");
    $("#continueBtn").textContent = currentQuestion === birthdayContent.questions.length - 1
      ? "ACCESS THE VAULT ↗" : "NEXT CLUE →";
  } else {
    selectedButton.classList.add("wrong");
    $("#answerFeedback").textContent = "Not quite. Investigate a little harder.";
    setTimeout(() => selectedButton.classList.remove("wrong"), 650);
  }
}

$("#continueBtn").addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < birthdayContent.questions.length) {
    renderQuestion();
  } else {
    updateVault();
    showScreen("vault");
  }
});

const birthdayMoment = new Date(birthdayContent.birthdayDate);

function updateVault() {
  const now = new Date();
  const remaining = birthdayMoment - now;
  if (remaining <= 0) {
    $("#vaultTitle").textContent = "Access granted.";
    $("#vaultMessage").textContent = "The day has arrived. The archive is officially open.";
    $("#countdown").classList.add("hidden");
    $("#openVaultBtn").classList.remove("hidden");
  } else {
    $("#vaultTitle").textContent = "The vault is waiting.";
    $("#vaultMessage").textContent = "The birthday archive will unlock when the day arrives.";
    $("#countdown").classList.remove("hidden");
    $("#openVaultBtn").classList.add("hidden");
    const totalSeconds = Math.floor(remaining / 1000);
    $("#days").textContent = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
    $("#hours").textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    $("#minutes").textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    $("#seconds").textContent = String(totalSeconds % 60).padStart(2, "0");
  }
}

$("#openVaultBtn").addEventListener("click", () => showScreen("birthday"));
updateVault();
setInterval(updateVault, 1000);

const fileList = $("#fileList");
const fileDetail = $("#fileDetail");

function makeParagraphs(paragraphs) {
  const wrapper = document.createElement("div");
  wrapper.className = "message-copy";
  paragraphs.forEach(text => {
    const p = document.createElement("p");
    p.textContent = text;
    wrapper.appendChild(p);
  });
  return wrapper;
}

function openFile(key) {
  const file = birthdayContent.files[key];
  if (!file) return;

  $("#detailNumber").textContent = file.number;
  $("#detailTitle").textContent = file.title;
  $("#detailSubtitle").textContent = file.subtitle;
  const body = $("#detailBody");
  body.innerHTML = "";

  if (file.type === "profile") {
    const layout = document.createElement("div");
    layout.className = "profile-layout";

    const photo = document.createElement("img");
    photo.className = "profile-photo";
    photo.src = "assets/images/anisah-profile.jpg";
    photo.alt = "Anisah's profile photograph";

    const info = document.createElement("div");
    info.className = "profile-facts";
    const facts = [
      ["SUBJECT NAME", "Anisah"],
      ["KNOWN AS", "Nisah"],
      ["STATUS", "One of a kind"],
      ["PERSONALITY", "Quiet, Stubborn, Stay Inside"],
      ["KNOWN TRAITS", "Funny, stubborn, expressive"],
      ["THREAT LEVEL", "Unpredictable — especially when joking 😂"]
    ];
    facts.forEach(([label, value]) => {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      p.append(strong, document.createTextNode(value));
      info.appendChild(p);
    });
    const note = document.createElement("p");
    note.className = "file-note";
    note.textContent = "INVESTIGATOR'S NOTE: Subject may appear quiet at first. But don't approach subject without permission😂";
    info.appendChild(note);

    layout.append(photo, info);
    body.appendChild(layout);
  } else {
    body.appendChild(makeParagraphs(file.paragraphs));
  }

  fileList.classList.add("hidden");
  fileDetail.classList.remove("hidden");
  fileDetail.scrollIntoView({ behavior: "smooth", block: "start" });
}

fileList.querySelectorAll(".file-card").forEach(card => {
  card.addEventListener("click", () => openFile(card.dataset.file));
});

$("#backToFiles").addEventListener("click", () => {
  fileDetail.classList.add("hidden");
  fileList.classList.remove("hidden");
  fileList.scrollIntoView({ behavior: "smooth", block: "start" });
});

createParticles();
