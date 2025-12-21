let quiz = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Markup", "None"],
    answer: 0
  },
  {
    question: "Which one is a JavaScript data type?",
     options: ["for", "while", "string", "loop"],
      answer: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
     options: ["<!-- -->", "//", "**", "##"],
      answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText =
    quiz[currentQuestion].question;

  let buttons = document.getElementsByClassName("option");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].innerText = quiz[currentQuestion].options[i];
  }

  document.getElementById("result").innerText = "";
}

function checkAnswer(selectedIndex) {
  let correctAnswer = quiz[currentQuestion].answer;

  if (selectedIndex === correctAnswer) {
    document.getElementById("result").innerText = "Correct!";
    score++;
  } else {
    document.getElementById("result").innerText =
      "Wrong! Correct answer is: " +
      quiz[currentQuestion].options[correctAnswer];
  }
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < quiz.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-container").innerHTML =
      `<h2>Quiz Finished!</h2>
       <p>Your score: ${score} / ${quiz.length}</p>`;
  }
}

loadQuestion();