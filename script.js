// Script for countdown, surprise reveal, slideshow, confetti and YouTube music
const surpriseBtn = document.getElementById('surpriseBtn');
const surprise = document.getElementById('surprise');
const again = document.getElementById('again');
const playMusicBtn = document.getElementById('playMusic');
const pauseMusicBtn = document.getElementById('pauseMusic');
// Array of birthday quotes
const quotes = [
  "May your birthday be as special as you are! 🎂",
  "Cheers to another year of joy and adventures! 🥳",
  "Wishing you a day full of love, laughter, and cake! 🍰",
  "You are amazing, and today we celebrate YOU! 💖",
  "Happy Birthday Priya! May all your dreams come true! 🌟",
  "Another year older, wiser, and more fabulous! 🎉"
];

const quoteText = document.getElementById('quoteText');
const newQuoteBtn = document.getElementById('newQuoteBtn');

newQuoteBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
});


const targetYear = new Date().getFullYear();
const targetDate = new Date(targetYear, 9, 26, 0,0,0); // Oct = month 9
// if target already passed this year, use next year
if (targetDate.getTime() <= Date.now()) {
  targetDate.setFullYear(targetYear + 1);
}
const flames = document.querySelectorAll('.flame');
const cake = document.getElementById('cake');
const cutBtn = document.getElementById('cutCakeBtn');
const blowBtn = document.getElementById('blowCandlesBtn');

// Cut the cake animation
cutBtn.addEventListener('click', () => {
  cake.classList.add('cut');
  setTimeout(() => {
    cake.classList.remove('cut'); // optional: reset
  }, 800);
});

// Blow out candles animation
blowBtn.addEventListener('click', () => {
  flames.forEach(flame => {
    flame.style.animation = 'none';
    flame.style.opacity = '0';
  });
});


function updateCountdown(){
  const now = new Date();
  const diff = targetDate - now;
  if (diff <= 0) {
    document.getElementById('days').textContent = 0;
    document.getElementById('hours').textContent = 0;
    document.getElementById('minutes').textContent = 0;
    document.getElementById('seconds').textContent = 0;
    return;
  }
  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
  const seconds = Math.floor((diff % (1000*60)) / 1000);
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// Slideshow logic
let slides = Array.from(document.querySelectorAll('.slideshow img'));
let current = 0;
function showSlide(i){
  slides.forEach(s=>s.classList.remove('active'));
  slides[i].classList.add('active');
  // update main photo too
  const mainPhoto = document.getElementById('mainPhoto');
  if (mainPhoto) mainPhoto.src = slides[i].src;
}
showSlide(0);
document.getElementById('prev').addEventListener('click', ()=>{ current = (current-1+slides.length)%slides.length; showSlide(current); });
document.getElementById('next').addEventListener('click', ()=>{ current = (current+1)%slides.length; showSlide(current); });

// Surprise reveal: when user clicks, show surprise and start confetti and music
surpriseBtn.addEventListener('click', ()=> {
  surprise.classList.remove('hidden');
  surprise.setAttribute('aria-hidden','false');
  startConfetti();
  // start music via YouTube player if ready
  if (window.player && typeof window.player.playVideo === 'function') {
    window.player.playVideo();
  }
});

// Celebrate again to replay confetti
again.addEventListener('click', ()=>{
  startConfetti();
  if (window.player && typeof window.player.playVideo === 'function') window.player.playVideo();
});

// Confetti canvas
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
function resizeCanvas(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
let confettis = [];
function randomConfetti(){
  return { x: Math.random()*canvas.width, y: Math.random()*-canvas.height, r:Math.random()*6+2, d:Math.random()*0.7, color: `hsl(${Math.random()*360},100%,60%)` };
}
function startConfetti(){
  confettis = Array.from({length:200}, randomConfetti);
  let t = setInterval(()=>{
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confettis.forEach(c=>{
      ctx.beginPath();
      ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
      ctx.fillStyle = c.color;
      ctx.fill();
      c.y += 2 + c.d;
      c.x += Math.sin(c.y*0.02);
      if (c.y > canvas.height){ c.y = -10; c.x = Math.random()*canvas.width; }
    });
  },20);
  // stop after 12s
  setTimeout(()=>clearInterval(t), 12000);
}

// YouTube IFrame API for music (uses the video id you provided)
let tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
document.body.appendChild(tag);

let player;
function onYouTubeIframeAPIReady(){
  player = new YT.Player('player', {
    height: '0', width: '0',
    videoId: 'nAw2ooeubSQ',
    playerVars: { 'playsinline': 1, 'autoplay': 0, 'controls': 0, 'rel':0, 'loop':1, 'playlist':'nAw2ooeubSQ' },
    events: {}
  });
  window.player = player;
}
playMusicBtn.addEventListener('click', ()=>{ if (player) player.playVideo(); });
pauseMusicBtn.addEventListener('click', ()=>{ if (player) player.pauseVideo(); });

// make first slide visible after images load
window.addEventListener('load', ()=>{ slides = Array.from(document.querySelectorAll('.slideshow img')); showSlide(0); });
