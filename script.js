const quizData = {
  general: [
    {
      question: "What is the capital of India?",
      answers: ["Mumbai", "Delhi", "Chennai", "Pune"],
      correct: "Delhi"
    },
    {
      question: "How many continents are there?",
      answers: ["5", "6", "7", "8"],
      correct: "7"
    }
  ],

  science: [
    {
      question: "Water formula?",
      answers: ["CO2", "H2O", "O2", "NaCl"],
      correct: "H2O"
    },
    {
      question: "Planet nearest Sun?",
      answers: ["Earth", "Venus", "Mercury", "Mars"],
      correct: "Mercury"
    }
  ],

  tech: [
    {
      question: "HTML stands for?",
      answers: [
        "Hyper Text Markup Language",
        "High Text Language",
        "Home Tool Markup Language",
        "Hyper Transfer Language"
      ],
      correct: "Hyper Text Markup Language"
    },
    {
      question: "JavaScript file extension?",
      answers: [".js", ".html", ".css", ".java"],
      correct: ".js"
    }
  ]
};

let currentQuiz = [];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const startBtn = document.getElementById("start-btn");
const category = document.getElementById("category");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

startBtn.addEventListener("click", startQuiz);

function startQuiz() {

  currentQuiz = quizData[category.value];

  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");

  loadQuestion();
}

function loadQuestion() {

  clearInterval(timer);

  if(currentQuestion >= currentQuiz.length){
      finishQuiz();
      return;
  }

  timeLeft = 15;
  timerEl.textContent = timeLeft;

  timer = setInterval(() => {
      timeLeft--;
      timerEl.textContent = timeLeft;

      if(timeLeft === 0){
          currentQuestion++;
          loadQuestion();
      }
  },1000);

  const q = currentQuiz[currentQuestion];

  questionEl.textContent = q.question;

  answersEl.innerHTML = "";

  q.answers.forEach(answer => {

      const btn = document.createElement("button");

      btn.classList.add("answer-btn");
      btn.textContent = answer;

      btn.onclick = () => checkAnswer(answer);

      answersEl.appendChild(btn);
  });

  updateProgress();
}

function checkAnswer(answer){

  if(answer === currentQuiz[currentQuestion].correct){
      score += 10;
      scoreEl.textContent = score;
  }

  currentQuestion++;
  loadQuestion();
}

function updateProgress(){

  const progress =
      (currentQuestion / currentQuiz.length) * 100;

  progressBar.style.width = progress + "%";
}

function finishQuiz(){

  clearInterval(timer);

  document.getElementById("quiz-screen")
      .classList.add("hidden");

  document.getElementById("result-screen")
      .classList.remove("hidden");

  document.getElementById("final-score")
      .textContent = score;
}