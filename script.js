document.addEventListener("DOMContentLoaded", () => {
  const startButton = document.getElementById("start-btn");
  const nextButton = document.getElementById("next-btn");
  const restartButton = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");

  const questions = [
    {
      question: "What is the capital of France?",
      choices: ["Berlin", "Madrid", "Paris", "Rome"],
      answer: "Paris",
    },
    {
      question: "What is 2 + 2?",
      choices: ["3", "4", "5", "6"],
      answer: "4",
    },
    {
      question: "What is the largest planet in our solar system?",
      choices: ["Earth", "Jupiter", "Mars", "Saturn"],
      answer: "Jupiter",
    },
  ];

  let currentQuizIndex = 0;
  let score = 0;

  startButton.addEventListener("click", startQuiz);
  nextButton.addEventListener("click", () => {
    currentQuizIndex++;
    if (currentQuizIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  restartButton.addEventListener("click", () => {
    currentQuizIndex = 0;
    score = 0;
    startButton.classList.remove("hidden");
    resultContainer.classList.add("hidden");
  });

  function startQuiz() {
    startButton.classList.add("hidden");
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    score = 0;
    currentQuizIndex = 0;
    showQuestion();
  }

  function showQuestion() {
    nextButton.classList.add("hidden");
    questionText.textContent = questions[currentQuizIndex].question;
    choicesList.innerHTML = "";

    questions[currentQuizIndex].choices.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.addEventListener("click", () => selectAnswer(choice));
      choicesList.appendChild(li);
    });
  }

  function selectAnswer(choice) {
    const correctAnswer = questions[currentQuizIndex].answer;
    if (choice === correctAnswer) {
      score++;
    }
    nextButton.classList.remove("hidden");
  }

  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `Your score: ${score} out of ${questions.length}`;
  }
});
