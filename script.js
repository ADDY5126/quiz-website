const quizData = [
  {
    question: "Which of the following correctly creates a copy of an array?",
    options: [
      "let newArr = arr",
      "let newArr = arr.clone()",
      "let newArr = [...arr]",
      "let newArr = copy(arr)"
    ],
    correct: 2
  },
  {
    question: "What will `typeof null` return in JavaScript?",
    options: [
      "null",
      "object",
      "undefined",
      "number"
    ],
    correct: 1
  },
  {
    question: "Which method is used to convert a JSON string into a JavaScript object?",
    options: [
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.parse()",
      "JSON.object()"
    ],
    correct: 2
  },
  {
    question: "What does the `===` operator check for?",
    options: [
      "Value equality only",
      "Type equality only",
      "Both value and type equality",
      "Neither value nor type equality"
    ],
    correct: 2
  },
  {
    question: "Which keyword prevents a variable from being reassigned?",
    options: [
      "var",
      "let",
      "static",
      "const"
    ],
    correct: 3
  },
  {
    question: "What will be the output of: `Boolean([])`?",
    options: [
      "false",
      "true",
      "undefined",
      "Error"
    ],
    correct: 1
  },
  {
    question: "Which array method returns a new array without modifying the original?",
    options: [
      "push()",
      "splice()",
      "map()",
      "sort()"
    ],
    correct: 2
  },
  {
    question: "What is the purpose of `event.preventDefault()`?",
    options: [
      "Stops event bubbling",
      "Stops default browser behavior",
      "Removes the event listener",
      "Reloads the page"
    ],
    correct: 1
  },
  {
    question: "Which statement about arrow functions is true?",
    options: [
      "They have their own `this`",
      "They cannot return values",
      "They inherit `this` from their parent scope",
      "They must always use parentheses"
    ],
    correct: 2
  },
  {
    question: "What does `Array.isArray()` check?",
    options: [
      "If a value is iterable",
      "If a value is an object",
      "If a value is an array",
      "If a value has indexes"
    ],
    correct: 2
  }
];



const questionEl = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option");
const optionsWrapper = document.getElementById("options-wrapper");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const startBtn = document.getElementById("start-btn");
const quizContainer = document.getElementById('quiz-container');
const startScreen = document.getElementById('start-screen');


let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;


quizContainer.style.display = 'none';
startScreen.style.display = 'block';


function startQuiz(){
  startBtn.addEventListener('click', () =>  {
    quizContainer.style.display = 'block';
    startScreen.style.display = 'none';
    loadQuestion();
})
}

function loadQuestion() {
  const currentQuiz = quizData[currentQuestion];
  questionEl.textContent = currentQuiz.question;

  optionButtons.forEach((button, index) => {
    button.textContent = currentQuiz.options[index];
    button.classList.remove("selected");
  });

  selectedAnswer = null;
  nextBtn.disabled = true;
}


optionButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
   
    optionButtons.forEach(btn => btn.classList.remove("selected"));

    
    button.classList.add("selected");
    selectedAnswer = index;

    
    nextBtn.disabled = false;
  });
});


nextBtn.addEventListener("click", () => {
  if (selectedAnswer === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    questionEl.textContent = `Quiz Finished! Your score: ${score}`;
    optionsWrapper.style.display = "none";
    nextBtn.style.display = "none";
    restartBtn.style.display = "block";
  }
});

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;

  optionsWrapper.style.display = "grid";
  nextBtn.style.display = "block";
  restartBtn.style.display = "none";

  loadQuestion();
});




const leavesContainer = document.getElementById("leaves-container");

function createLeaf() {
  const leaf = document.createElement("div");
  leaf.classList.add("leaf");

  leaf.textContent = "🍁";

  leaf.style.left = Math.random() * 100 + "vw";

  const size = Math.random() * 15 + 15;
  leaf.style.fontSize = size + "px";

  const duration = Math.random() * 5 + 5;
  leaf.style.animationDuration = duration + "s";

  leavesContainer.appendChild(leaf);

  setTimeout(() => {
    leaf.remove();
  }, duration * 1000);
}

setInterval(createLeaf, 400);





startQuiz();