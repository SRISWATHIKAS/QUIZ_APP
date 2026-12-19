const questions = [
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut locks your Windows laptop?",
    answers: ["Windows + L", "Windows + D", "Alt + L", "Ctrl + L"],
    correct: 0
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens File Explorer?",
    answers: ["Windows + F", "Windows + E", "Ctrl + E", "Alt + E"],
    correct: 1
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens Task Manager directly?",
    answers: ["Ctrl + Alt + T", "Alt + Shift + Esc", "Ctrl + Shift + Esc", "Windows + Esc"],
    correct: 2
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens the Windows screen-capture overlay?",
    answers: ["Windows + Shift + S", "Windows + S", "Ctrl + Shift + S", "Alt + Print Screen"],
    correct: 0
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "In File Explorer, which key renames the selected file?",
    answers: ["F1", "F2", "F5", "F12"],
    correct: 1
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens Windows Settings?",
    answers: ["Windows + I", "Windows + S", "Ctrl + I", "Alt + I"],
    correct: 0
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut displays the desktop by minimizing or restoring windows?",
    answers: ["Windows + M", "Windows + D", "Alt + D", "Ctrl + Windows + D"],
    correct: 1
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens clipboard history in Windows?",
    answers: ["Windows + C", "Ctrl + V", "Windows + V", "Windows + X"],
    correct: 2
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens Task View to see open windows and desktops?",
    answers: ["Windows + Tab", "Alt + Tab", "Ctrl + Tab", "Windows + T"],
    correct: 0
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens the Quick Link menu, also called the power-user menu?",
    answers: ["Windows + Q", "Windows + X", "Ctrl + X", "Alt + X"],
    correct: 1
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut closes the currently active app or window?",
    answers: ["Ctrl + F4", "Alt + F4", "Windows + F4", "Shift + F4"],
    correct: 1
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "In File Explorer, which shortcut creates a new folder?",
    answers: ["Ctrl + Shift + N", "Ctrl + N", "Alt + Shift + N", "Windows + N"],
    correct: 0
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "In most web browsers, which shortcut reopens the most recently closed tab?",
    answers: ["Ctrl + Shift + T", "Ctrl + Alt + T", "Alt + Shift + T", "Windows + T"],
    correct: 0
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "In most web browsers, which shortcut focuses the address bar?",
    answers: ["Ctrl + D", "Ctrl + L", "Alt + L", "Windows + L"],
    correct: 1
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens the Find function in most apps and browsers?",
    answers: ["Ctrl + G", "Ctrl + H", "Ctrl + F", "Alt + F"],
    correct: 2
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut opens the print dialog in most apps?",
    answers: ["Ctrl + P", "Ctrl + Shift + P", "Alt + P", "Windows + P"],
    correct: 0
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut undoes your most recent action in many apps?",
    answers: ["Ctrl + Y", "Ctrl + Z", "Alt + Z", "Ctrl + U"],
    correct: 1
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "Which shortcut commonly redoes an action you just undid?",
    answers: ["Ctrl + R", "Ctrl + Shift + Z", "Ctrl + Y", "Alt + Y"],
    correct: 2
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "In many documents, which shortcut jumps to the beginning?",
    answers: ["Ctrl + Home", "Ctrl + Page Up", "Alt + Home", "Shift + Home"],
    correct: 0
  },
  {
    topic: "Windows Laptop Shortcuts",
    question: "In many documents, which shortcut jumps to the end?",
    answers: ["Ctrl + Page Down", "Alt + End", "Ctrl + End", "Shift + End"],
    correct: 2
  }
];

let currentQuestion = 0;
let score = 0;
let answerSelected = false;

const questionNumber = document.querySelector("#questionNumber");
const scoreLive = document.querySelector("#scoreLive");
const progressBar = document.querySelector("#progressBar");
const topic = document.querySelector("#topic");
const questionText = document.querySelector("#questionText");
const answersElement = document.querySelector("#answers");
const answerFeedback = document.querySelector("#answerFeedback");
const nextButton = document.querySelector("#nextButton");
const quizView = document.querySelector("#quizView");
const resultView = document.querySelector("#resultView");
const finalScore = document.querySelector("#finalScore");
const resultTotal = document.querySelector("#resultTotal");
const resultTitle = document.querySelector("#resultTitle");
const resultMessage = document.querySelector("#resultMessage");
const resultIcon = document.querySelector("#resultIcon");
const restartButton = document.querySelector("#restartButton");

function renderQuestion() {
  const item = questions[currentQuestion];
  answerSelected = false;

  questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreLive.textContent = `Score: ${score}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  topic.textContent = item.topic;
  questionText.textContent = item.question;
  answersElement.replaceChildren();
  answerFeedback.textContent = "";
  nextButton.disabled = true;
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? "See my score <span aria-hidden=\"true\">→</span>"
    : "Next question <span aria-hidden=\"true\">→</span>";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.innerHTML = `
      <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
      <span>${answer}</span>
    `;
    button.addEventListener("click", () => selectAnswer(index, button));
    answersElement.appendChild(button);
  });
}

function selectAnswer(index, selectedButton) {
  if (answerSelected) return;

  answerSelected = true;
  const item = questions[currentQuestion];
  const buttons = [...answersElement.querySelectorAll(".answer-button")];

  selectedButton.classList.add("selected");
  if (index === item.correct) {
    selectedButton.classList.add("correct");
    score += 1;
  } else {
    selectedButton.classList.add("wrong");
    buttons[item.correct].classList.add("correct-answer");
    answerFeedback.textContent = `Not quite. The correct answer is: ${item.answers[item.correct]}.`;
  }

  buttons.forEach((button) => {
    button.disabled = true;
  });
  scoreLive.textContent = `Score: ${score}`;
  nextButton.disabled = false;
}

function showResults() {
  quizView.hidden = true;
  resultView.hidden = false;
  finalScore.textContent = score;
  resultTotal.textContent = questions.length;

  if (score === questions.length) {
    resultTitle.textContent = "Perfect score!";
    resultMessage.textContent = "Outstanding! You know your Windows laptop shortcuts inside out.";
    resultIcon.textContent = "★";
  } else if (score >= Math.ceil(questions.length * 0.7)) {
    resultTitle.textContent = "Great work!";
    resultMessage.textContent = "You have a strong grasp of Windows shortcuts. Keep it up!";
    resultIcon.textContent = "✓";
  } else if (score >= Math.ceil(questions.length * 0.4)) {
    resultTitle.textContent = "Good effort!";
    resultMessage.textContent = "You know several useful shortcuts. Try again to learn a few more!";
    resultIcon.textContent = "↗";
  } else {
    resultTitle.textContent = "Keep learning!";
    resultMessage.textContent = "Every expert starts somewhere. Review the answers and try again.";
    resultIcon.textContent = "!";
  }
}

nextButton.addEventListener("click", () => {
  if (!answerSelected) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  answerSelected = false;
  resultView.hidden = true;
  quizView.hidden = false;
  renderQuestion();
});

renderQuestion();
