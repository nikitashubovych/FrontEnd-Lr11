const words = [
  { word: "Apple", translate: "Яблуко", answer: null },
  { word: "Dog", translate: "Собака", answer: null },
  { word: "Cat", translate: "Кіт", answer: null },
  { word: "Sun", translate: "Сонце", answer: null },
  { word: "Water", translate: "Вода", answer: null },
  { word: "Book", translate: "Книга", answer: null },
  { word: "House", translate: "Будинок", answer: null },
  { word: "Car", translate: "Машина", answer: null },
  { word: "Tree", translate: "Дерево", answer: null },
  { word: "Flower", translate: "Квітка", answer: null },
];

let currentWordIndex = 0;
let rightAnswerCounter = 0;
let wrongAnswerCounter = 0;

const WORD_CONTAINER_EL = $(".word-container");
const ENGLISH_WORD_EL = $(".word-container .english-word");
const USER_ANSWER_EL = $(".word-container .user-answer");
const CORRECT_ANSWER_EL = $(".word-container .correct-answer");

const PREV_WORD_BTN_EL = $(".prev-word-btn");
const CURRENT_WORD_NUMBER_EL = $(".current-word-number");
const NEXT_WORD_BTN_EL = $(".next-word-btn");

const ANSWER_INPUT_EL = $(".input-for-answer");

const RIGHT_ANSWER_COUNTER_EL = $(".right p");
const WRONG_ANSWER_COUNTER_EL = $(".wrong p");

$(document).ready(init);

function init() {
  shuffleTheArray(words);

  ENGLISH_WORD_EL.text(`${words[currentWordIndex].word}`);

  PREV_WORD_BTN_EL.on("click", () => slideWord(-1));
  CURRENT_WORD_NUMBER_EL.text(`${currentWordIndex + 1}/10`);
  NEXT_WORD_BTN_EL.on("click", () => slideWord(1));

  RIGHT_ANSWER_COUNTER_EL.text(rightAnswerCounter);
  WRONG_ANSWER_COUNTER_EL.text(wrongAnswerCounter);

  ANSWER_INPUT_EL.on("keydown", (event) => checkAnswer(event));
}

//====================ДОПОМІЖНІ ФУНКЦІЇ====================
function shuffleTheArray(array) {
  for (let i = 0; i < 15; i++) {
    const firstWordIndex = randomInteger(0, 9);
    const secondWordIndex = randomInteger(0, 9);

    const pivot = array[firstWordIndex];
    array[firstWordIndex] = array[secondWordIndex];
    array[secondWordIndex] = pivot;
  }
}

function randomInteger(min, max) {
  let rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
}

function slideWord(number) {
  currentWordIndex += number;

  if (currentWordIndex < 0) currentWordIndex = 9;
  if (currentWordIndex > 9) currentWordIndex = 0;

  renderWordCard();
}

function renderWordCard() {
  const userAnswer = words[currentWordIndex].answer;
  const rightAnswer = words[currentWordIndex].translate;

  if (userAnswer !== null) {
    CORRECT_ANSWER_EL.text(`Правильна відповідь: ${rightAnswer}`);
    USER_ANSWER_EL.text(`Ваша відповідь: ${userAnswer}`);
    if (userAnswer.toLowerCase() === rightAnswer.toLowerCase()) {
      WORD_CONTAINER_EL.css("box-shadow", "0 4px 6px rgba(0, 255, 0, 0.5)");
    } else {
      WORD_CONTAINER_EL.css("box-shadow", "0 4px 6px rgba(255, 0, 0, 0.5)");
    }
  } else {
    WORD_CONTAINER_EL.css("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.2)");
    USER_ANSWER_EL.text("");
    CORRECT_ANSWER_EL.text("");
  }

  ANSWER_INPUT_EL.val("");
  CURRENT_WORD_NUMBER_EL.text(`${currentWordIndex + 1}/10`);
  ENGLISH_WORD_EL.text(`${words[currentWordIndex].word}`);
}

function checkAnswer(event) {
  if (words[currentWordIndex].answer !== null) {
    return;
  }

  const userAnswer = ANSWER_INPUT_EL.val();
  const rightAnswer = words[currentWordIndex].translate;

  if (event.key === "Enter") {
    if (userAnswer === "") {
      alert("Введіть відповідь!");
      return;
    }

    words[currentWordIndex].answer = userAnswer;

    if (userAnswer.toLowerCase() === rightAnswer.toLowerCase()) {
      rightAnswerCounter++;
      RIGHT_ANSWER_COUNTER_EL.text(rightAnswerCounter);
    } else {
      wrongAnswerCounter++;
      WRONG_ANSWER_COUNTER_EL.text(wrongAnswerCounter);
    }

    renderWordCard();
  }
}
