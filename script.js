function goTo(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (pageId === 'page2') startCountdown();
}

let countdownTimer;
function startCountdown() {
  clearInterval(countdownTimer);
  let seconds = 3;
  const counter = document.getElementById('countdown');
  counter.textContent = seconds;
  countdownTimer = setInterval(() => {
    seconds -= 1;
    counter.textContent = Math.max(seconds, 0);
    if (seconds <= 0) clearInterval(countdownTimer);
  }, 1000);
}

// Change these three messages to your own surprise ideas.
const giftMessages = [
  "Surprise 1: One giant hug and unlimited love. ♡",
  "Surprise 2: A promise to make more memories together!",
  "Surprise 3: You get to choose our next little adventure!"
];

function openGift(index) {
  document.getElementById('giftMessage').textContent = giftMessages[index];
}
