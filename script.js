const startBtn = document.querySelector(".start-btn");
const popupInfo = document.querySelector(".popup-info");
const exitBtn = document.querySelector(".exit-btn");
const main = document.querySelector(".main");
const continueBtn = document.querySelector(".continue-btn");
const quizSection = document.querySelector(".quiz-section");
const quizBox = document.querySelector(".quiz-box");
const prevBtn = document.querySelector(".prev-btn");
const submitBtn = document.querySelector(".submit-btn");
const resultBox = document.querySelector(".result-box");
const finalScore = document.querySelector(".final-score");
const restartBtn = document.querySelector(".restart-btn");

let score = 0; // initialize score
let answeredQuestions = [];
startBtn.onclick = () => {
  popupInfo.classList.add("active");
  main.classList.add("active");
};
exitBtn.onclick = () => {
  popupInfo.classList.remove("active");
  main.classList.remove("active");
};
continueBtn.onclick = () => {
  quizSection.classList.add("active");
  popupInfo.classList.remove("active");
  main.classList.remove("active");
  quizBox.classList.add("active");

  showQuestions(0);
  questionCounter(1);
};

let questionCount = 0;
let questionNumb = 0;
const nextBtn = document.querySelector(".next-btn");
nextBtn.onclick = () => {
  if (questionCount < questions.length - 1) {
    questionCount++;
    showQuestions(questionCount);
    questionCounter(questionCount + 1);
  } else {
    clearInterval(timer); // stop timer
    showResult();
  }
};

const optionList = document.querySelector(".option-list");
function showQuestions(index) {
  const questionText = document.querySelector(".question-text");
  questionText.textContent = `${questions[index].numb}. ${questions[index].question}`;

  // Show/hide buttons
  if (index === questions.length - 1) {
    // last question
    nextBtn.style.display = "none";
    submitBtn.style.display = "inline-block";
  } else {
    nextBtn.style.display = "inline-block";
    submitBtn.style.display = "none";
  }

  // Render options (your existing code)
  optionList.innerHTML = "";
  questions[index].options.forEach((optionText) => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = optionText;
    optionList.appendChild(div);

    if (answeredQuestions.includes(index)) {
      div.classList.add("disabled");
      div.style.pointerEvents = "none";
      if (optionText === questions[index].answer) {
        div.classList.add("correct");
      }
    } else {
      div.addEventListener("click", () => optionSelected(div));
    }
  });

  resetTimer(); // restart timer if not answered
}

function optionSelected(selectedOption) {
  clearInterval(timer); // stop timer immediately
  let userAnswer = selectedOption.textContent;
  let correctAnswer = questions[questionCount].answer;

  // Only allow answering if not already answered
  if (!answeredQuestions.includes(questionCount)) {
    if (userAnswer === correctAnswer) {
      selectedOption.classList.add("correct");
      score++;
    } else {
      selectedOption.classList.add("incorrect");
      showCorrectAnswer(); // highlight correct answer
    }

    disableOptions();

    // Mark this question as answered
    answeredQuestions.push(questionCount);

    // Update score display
    const scoreDisplay = document.querySelector(".header-score");
    scoreDisplay.textContent = `Score: ${score}`;
  }
}

function questionCounter(index) {
  const questionTotal = document.querySelector(".question-total");
  questionTotal.textContent = `${index} of ${questions.length} Questions`;
}
let timer;
let timeValue = 30; // seconds for each question

function startTimer() {
  let time = timeValue;
  const timerDisplay = document.getElementById("timer");
  timerDisplay.textContent = `Time: ${time}s`;

  timer = setInterval(() => {
    time--;
    timerDisplay.textContent = `Time: ${time}s`;

    if (time <= 0) {
      clearInterval(timer);
      console.log("Time's up!");
      showCorrectAnswer(); // highlight correct answer
      disableOptions();

      // Move to next question after 2 seconds
      setTimeout(() => {
        nextQuestion();
      }, 2000);
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  if (!answeredQuestions.includes(questionCount)) {
    startTimer();
  }
}
function showCorrectAnswer() {
  const correctAnswer = questions[questionCount].answer;
  const allOptions = optionList.children;
  for (let i = 0; i < allOptions.length; i++) {
    if (allOptions[i].textContent === correctAnswer) {
      allOptions[i].classList.add("correct");
    }
  }
}
prevBtn.onclick = () => {
  if (questionCount > 0) {
    questionCount--;
    showQuestions(questionCount);
    questionCounter(questionCount + 1);

    // Reset timer for the previous question
    resetTimer();

    // Optional: re-enable options if previously disabled
    enableOptions();
  }
};
function enableOptions() {
  const allOptions = optionList.children;
  for (let i = 0; i < allOptions.length; i++) {
    allOptions[i].classList.remove("disabled", "correct", "incorrect");
    allOptions[i].style.pointerEvents = "auto";
  }
}
function disableOptions() {
  const allOptions = optionList.children;
  for (let i = 0; i < allOptions.length; i++) {
    allOptions[i].classList.add("disabled"); // visually mark disabled
    allOptions[i].style.pointerEvents = "none"; // prevent clicking
  }
}
submitBtn.onclick = () => {
  clearInterval(timer); // stop timer
  showResult();
};
function showResult() {
  quizBox.style.display = "none"; // hide quiz UI
  resultBox.style.display = "block"; // show result UI

  finalScore.textContent = `Your final score is ${score} out of ${questions.length}`;
}

// Restart quiz
restartBtn.onclick = () => {
  resultBox.style.display = "none"; // hide result UI
  quizBox.style.display = "block"; // show quiz again

  // Reset state
  score = 0;
  answeredQuestions = [];
  questionCount = 0;

  // Reset UI
  document.querySelector(".header-score").textContent = "Score: 0";
  nextBtn.style.display = "inline-block";
  submitBtn.style.display = "none";

  // Show first question
  showQuestions(0);
  questionCounter(1);
  resetTimer();
};

function bindQuizEvents() {
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  const submitBtn = document.querySelector(".submit-btn");

  prevBtn.onclick = () => {
    if (questionCount > 0) {
      questionCount--;
      showQuestions(questionCount);
      questionCounter(questionCount + 1);
      resetTimer();
    }
  };

  nextBtn.onclick = () => {
    if (questionCount < questions.length - 1) {
      questionCount++;
      showQuestions(questionCount);
      questionCounter(questionCount + 1);
    } else {
      clearInterval(timer);
      showResult();
    }
  };

  submitBtn.onclick = () => {
    clearInterval(timer);
    showResult();
  };
}
restartBtn.onclick = () => {
  resultBox.style.display = "none";
  quizBox.style.display = "block";

  // Reset state
  score = 0;
  answeredQuestions = [];
  questionCount = 0;

  // Reset UI
  document.querySelector(".header-score").textContent = "Score: 0";
  nextBtn.style.display = "inline-block";
  submitBtn.style.display = "none";

  // Show first question again
  showQuestions(0);
  questionCounter(1);
  resetTimer();
};

// Scroll to About section
const aboutBtn = document.getElementById("aboutBtn");
aboutBtn.onclick = function (e) {
  e.preventDefault(); // prevent default jump
  const aboutSection = document.querySelector(".about-section");
  aboutSection.scrollIntoView({ behavior: "smooth" });
};

// Optional: scroll to Home section
const homeBtn = document.getElementById("homeBtn");
homeBtn.onclick = function (e) {
  e.preventDefault();
  const homeSection = document.querySelector(".home");
  homeSection.scrollIntoView({ behavior: "smooth" });
};

// About and Contact Section Controls
document.getElementById("aboutBtn").onclick = function () {
  document.querySelector(".about-section").style.display = "flex";
};

document.getElementById("contactBtn").onclick = function () {
  document.querySelector(".contact-section").style.display = "flex";
};

document.getElementById("aboutCloseBtn").onclick = function () {
  document.querySelector(".about-section").style.display = "none";
};

document.getElementById("contactCloseBtn").onclick = function () {
  document.querySelector(".contact-section").style.display = "none";
};

// Close sections when clicking outside
window.onclick = function (event) {
  let aboutSection = document.querySelector(".about-section");
  let contactSection = document.querySelector(".contact-section");

  if (event.target === aboutSection) {
    aboutSection.style.display = "none";
  }
  if (event.target === contactSection) {
    contactSection.style.display = "none";
  }
};
