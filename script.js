const openBtn = document.getElementById('openLetter');
const modal = document.getElementById('modal');
const backdrop = document.getElementById('backdrop');
const closeBtn = document.getElementById('close');
const letterEl = document.getElementById('letter');
const replayBtn = document.getElementById('replay');
const downloadLink = document.getElementById('download');

// elementos do countdown
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const blockMessage = document.getElementById('blockMessage');
const countdown = document.getElementById('countdown');

// data alvo: 6 de novembro de 2025
const TARGET_DATE = new Date('2025-11-06T00:00:00').getTime();

// guard clauses
if(!openBtn || !modal || !letterEl){
  console.warn('Elementos essenciais não encontrados — script abortado.');
}

// atualiza o countdown
function updateCountdown() {
  const now = new Date().getTime();
  const distance = TARGET_DATE - now;
  
  if (distance <= 0) {
    // libera acesso à carta
    if(openBtn) openBtn.disabled = false;
    if(blockMessage) blockMessage.style.display = 'none';
    if(countdown) countdown.style.display = 'none';
    return;
  }
  
  // calcula tempo restante
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  
  // atualiza elementos
  if(daysEl) daysEl.textContent = days.toString().padStart(2, '0');
  if(hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
  if(minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
  if(secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
}

const letterText = `Meu amor,

Desde o dia em que te conheci, meu mundo ganhou cores que eu não sabia que existiam. Seu sorriso ilumina meus dias e sua presença me dá coragem. Quero construir memórias, viajar, rir e envelhecer ao seu lado. Obrigado por ser quem você é — gentil, forte e incrivelmente maravilhosa.
feliz 1 mês!

Com todo meu carinho,
[Samuel, seu amor!]`;

function openModal(){
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
  typeWriter(letterText, letterEl);
}

function closeModal(){
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
}

let _typeInterval = null;
function typeWriter(text, target, speed = 28){
  if(!target) return;
  cancelType();
  target.textContent = '';
  let i = 0;
  _typeInterval = setInterval(()=>{
    target.textContent += text.charAt(i);
    i++;
    if(i >= text.length) cancelType();
  }, speed);
}

function cancelType(){
  if(_typeInterval) clearInterval(_typeInterval);
  _typeInterval = null;
}

if(openBtn) openBtn.addEventListener('click', openModal);
if(closeBtn) closeBtn.addEventListener('click', closeModal);
if(backdrop) backdrop.addEventListener('click', closeModal);
if(replayBtn) replayBtn.addEventListener('click', ()=> typeWriter(letterText, letterEl));

if(downloadLink){
  downloadLink.addEventListener('click', (e) =>{
    e.preventDefault();
    const blob = new Blob([letterText], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    downloadLink.setAttribute('href', url);
    downloadLink.setAttribute('download', 'minha_carta.txt');
    // trigger automatic download
    downloadLink.click();
    setTimeout(()=> URL.revokeObjectURL(url), 5000);
  });
}

// small decorative hearts floating
(function spawnHearts(){
  const colors = ['#ff6b8a','#ff9bb3','#ffd1e0'];
  function make(){
    const div = document.createElement('div');
    div.className = 'heart-deco';
    const size = Math.random()*28 + 20;
    div.style.left = Math.random()*100 + 'vw';
    div.style.top = Math.random()*90 + 'vh';
    div.style.opacity = 0.9*(Math.random()*0.7+0.3);
    div.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${colors[Math.floor(Math.random()*colors.length)]}"><path d="M12 21s-8.5-5.6-10.2-8.1C-.2 9.8 3 4 7 4c2.2 0 3.4 1.4 5 3.6C13.6 5.4 14.8 4 17 4c4 0 7.2 5.8 5.2 8.9C20.5 15.4 12 21 12 21z"/></svg>`;
    document.body.appendChild(div);
    setTimeout(()=> div.remove(), 8000);
  }
  setInterval(make, 900);
})();

// accessibility: focus primary button on load
window.addEventListener('load', ()=>{
  // inicia contagem regressiva
  updateCountdown();
  setInterval(updateCountdown, 1000);
  
  // só foca o botão se estiver liberado
  if(openBtn && !openBtn.disabled) {
    openBtn.focus();
  }
});
