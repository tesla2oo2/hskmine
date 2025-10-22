const words = [
  { hanzi: "你", pinyin: "nǐ", meaning: "you" },
  { hanzi: "好", pinyin: "hǎo", meaning: "good" },
  { hanzi: "谢谢", pinyin: "xièxie", meaning: "thanks" },
  { hanzi: "再见", pinyin: "zàijiàn", meaning: "goodbye" },
];

let currentIndex = 0;

function showWord() {
  const word = words[currentIndex];
  document.getElementById("hanzi").textContent = word.hanzi;
  document.getElementById("pinyin").textContent = word.pinyin;
  document.getElementById("meaning").textContent = word.meaning;
}

document.getElementById("know").addEventListener("click", nextWord);
document.getElementById("unsure").addEventListener("click", nextWord);
document.getElementById("dontknow").addEventListener("click", nextWord);

function nextWord() {
  currentIndex = (currentIndex + 1) % words.length;
  showWord();
}

showWord();
