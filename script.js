const btn = document.getElementById('wishBtn');
const confetti = document.getElementById('confetti');
const music = document.getElementById('music');

function makeConfetti() {
  // clear old pieces
  confetti.innerHTML = '';
  for (let i = 0; i < 30; i++) {
    const el = document.createElement('div');
    el.className = 'piece';
    el.style.left = Math.random() * 100 + '%';
    el.style.background = ['#FFD700','#FF69B4','#7FFFD4','#87CEFA'][i % 4];
    el.style.transform = `translateY(0) rotate(${Math.random()*360}deg)`;
    el.style.animationDelay = (Math.random()*0.3) + 's';
    confetti.appendChild(el);
  }
}

btn.addEventListener('click', () => {
  document.getElementById('title').textContent = 'Wish Sent! ✨';
  document.getElementById('message').textContent = 'Your wish is on its way!';
  makeConfetti();
  if (music) { music.currentTime = 0; music.play().catch(()=>{}); }
});
