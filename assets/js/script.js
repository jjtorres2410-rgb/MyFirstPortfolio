const words = ["Jay Torres"]; // change these
const typing = document.getElementById("typing");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const word = words[wordIndex];

  if (!deleting) {
    charIndex++;
    if (charIndex === word.length) {
      deleting = true;
      typing.textContent = word.slice(0, charIndex);
      return setTimeout(type, 1500); // pause when the word is complete
    }
  } else {
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  typing.textContent = word.slice(0, charIndex);
  setTimeout(type, deleting ? 60 : 110);
}

type();

document.querySelectorAll('.skill-card').forEach(function (card) {
  card.addEventListener('click', function () {
    card.classList.toggle('open');
  });
});