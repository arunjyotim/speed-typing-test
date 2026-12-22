const wordList = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "I",
  "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
  "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",  
  "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
  "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
  "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
  "back", "after", "use", "two", "how", "our", "work", "first", "well", "way",
  "even", "new", "want", "because", "any", "these", "give", "day", "most", "us"  
];
const testDuration = 30;
let timer = null;
let timeLeft = testDuration;
let isRunning = false;
let correctChars = 0;
let totalTypedChars = 0;  
let words = [];
let currentIndex = 0;
const wpmVal = document.getElementById("wpm-val");
const accVal = document.getElementById("acc-val");
const timeVal = document.getElementById("time-val");
const wordDisplay = document.getElementById("word-display");
const wordInput = document.getElementById("word-input");  
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const testArea = document.getElementById("test-area");
const resultsArea = document.getElementById("results-area");
const finalWpm = document.getElementById("final-wpm");
const finalAcc = document.getElementById("final-acc");
const restartBtn = document.getElementById("restart-btn");  
function shuffle(array) {
  let currentIndex = array.length;
  let temporaryValue, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;
    temporaryValue = array[currentIndex];  
    array[currentIndex] = array[randomIndex];
    array[randomIndex] = temporaryValue;
  }
  return array;
}
function initTest() {
  words = shuffle([...wordList]).slice(0, 40);  
  currentIndex = 0;
  timeLeft = testDuration;
  isRunning = false;
  correctChars = 0;
  totalTypedChars = 0;
  wpmVal.textContent = "0";
  accVal.textContent = "100%";  
  timeVal.textContent = timeLeft;
  wordInput.value = "";
  wordInput.disabled = true;
  startBtn.disabled = false;
  resetBtn.disabled = true;
  testArea.classList.remove("hidden");
  resultsArea.classList.add("hidden");  
  renderWords();
}
function renderWords() {
  wordDisplay.innerHTML = "";
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "word";  
    if (index === currentIndex) {
      span.classList.add("current");
    }
    span.textContent = word;
    wordDisplay.appendChild(span);
  });
}  
function startTest() {
  initTest();
  isRunning = true;
  wordInput.disabled = false;
  wordInput.focus();
  startBtn.disabled = true;
  resetBtn.disabled = false;  
  timer = setInterval(() => {
    timeLeft--;
    timeVal.textContent = timeLeft;
    if (timeLeft <= 0) {
      endTest();
    }
  }, 1000);  
}
function endTest() {
  clearInterval(timer);
  isRunning = false;
  wordInput.disabled = true;
  testArea.classList.add("hidden");
  resultsArea.classList.remove(  
    "hidden"
  );
  const minutes = testDuration / 60;
  const wpm = Math.round((correctChars / 5) / minutes);
  const accuracy = totalTypedChars > 0 ? Math.round((correctChars / totalTypedChars) * 100) : 100;
  finalWpm.textContent = wpm;
  finalAcc.textContent = accuracy + "%";  
}
wordInput.addEventListener("keydown", (e) => {
  if (!isRunning) {
    return;
  }
  if (e.key === " ") {
    e.preventDefault();  
    const typed = wordInput.value.trim();
    if (typed.length === 0) {
      return;
    }
    totalTypedChars += typed.length + 1;
    const target = words[currentIndex];
    const wordElements = wordDisplay.children;  
    if (typed === target) {
      correctChars += target.length + 1;
      wordElements[currentIndex].classList.add("correct");
    } else {
      wordElements[currentIndex].classList.add(
        "incorrect"
      );  
    }
    wordElements[currentIndex].classList.remove("current");
    currentIndex++;
    wordInput.value = "";
    if (currentIndex < words.length) {
      wordElements[currentIndex].classList.add("current");
    } else {  
      endTest();
    }
    const minutes = (testDuration - timeLeft) / 60;
    if (minutes > 0) {
      const currentWpm = Math.round((correctChars / 5) / minutes);
      wpmVal.textContent = currentWpm;
    }  
  }
});
startBtn.addEventListener("click", startTest);
resetBtn.addEventListener("click", initTest);
restartBtn.addEventListener("click", initTest);
initTest();


