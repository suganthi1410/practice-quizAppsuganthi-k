const questionArray = [
  {
    question: "What color is the sky?",
    choice: ["blue", "red", "purple", "gray"],
    answer: 0
  },
  {
    question: "what's 2+2",
    choice: ["2", "4", "6", "8"],
    answer: 1
  },
  {
    question: "Which food is edible?",
    choice: ["paper", "banana", "metal", "pencil"],
    answer: 1
  }
]

let currentIndex = 0;

const question = document.getElementById("question");
const answerButtons = [document.getElementById("button-1"),
document.getElementById("button-2"),
document.getElementById("button-3"),
document.getElementById("button-4")
];

const result = document.getElementById("result");
const nextQuestion = document.getElementById("next-question");
question.textContent = questionArray[currentIndex].question;
answerButtons.textContent = questionArray[currentIndex].choice[0];
for (let i = 0; i < answerButtons.length; i++) {
  answerButtons[i].textContent = questionArray[currentIndex].choice[i];
}



answerButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (answerButtons[currentIndex].textContent === questionArray[currentIndex].choice[questionArray[currentIndex].answer]) {
      result.textContent = "Correct"

    } else {
      result.textContent = `Incorrect: Correct answer was: ${questionArray[currentIndex].choice[questionArray[currentIndex].answer]}`
    }
    answerButtons.forEach(button => {
      button.disabled = true;
    })
  })
})

nextQuestion.addEventListener("click", () => {

  if (currentIndex < questionArray.length) {
    currentIndex++;
    for (let i = 0; i < answerButtons.length; i++) {
      question.textContent = questionArray[currentIndex].question
      answerButtons[i].textContent = questionArray[currentIndex].choice[i];
      answerButtons.forEach(button => {
        button.disabled = false;
      })
    }
  } else {
    alert("You have finished the quiz!");
  }
})