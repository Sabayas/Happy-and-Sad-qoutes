let happyButton = document.getElementById("btn-happy");
let sadButton = document.getElementById("btn-sad");
let displayStatus = document.querySelector(".status");


const happyQuotes = [
  "Happiness is not by chance, but by choice.",
  "The best way to cheer yourself is to try to cheer someone else up.",
  "Every day may not be good, but there is something good in every day.",
  "Happiness is a journey, not a destination.",
  "Do more of what makes you happy."
];

const sadQuotes = [
  "Tears come from the heart and not from the brain.",
  "Sometimes it's better to be alone. Nobody can hurt you.",
  "Sadness flies away on the wings of time.",
  "The word 'happy' would lose its meaning if it were not balanced by sadness.",
  "Every human walks around with a certain kind of sadness."
];
happyButton.addEventListener("click", function() {
  let randomhappy = Math.floor(Math.random()* happyQuotes.length);
  displayStatus.innerHTML = happyQuotes[randomhappy];
  
});

sadButton.addEventListener("click", function() {
  let randomsad = Math.floor(Math.random()* sadQuotes.length);
  displayStatus.innerHTML = sadQuotes[randomsad];
  
});