// 1. CONTROLE DE TAMANHO DA FONTE
let currentFontSize = 100;

function updateFontSizeDisplay() {
  const btnReset = document.getElementById('btnTextReset');
  if (btnReset) btnReset.innerText = currentFontSize + '%';
}

function changeFontSize(step) {
  currentFontSize += step * 10;
  if (currentFontSize < 80) currentFontSize = 80;
  if (currentFontSize > 150) currentFontSize = 150;
  
  // Alterado para documentElement (tag html) para forçar o Tailwind a escalar os 'rem'
  document.documentElement.style.fontSize = currentFontSize + '%';
  updateFontSizeDisplay();
}

function resetFontSize() {
  currentFontSize = 100;
  document.documentElement.style.fontSize = '100%';
  updateFontSizeDisplay();
}

// 2. SELETOR DE TEMAS E CONTRASTE
function applyTheme(themeValue) {
  const htmlTag = document.documentElement;
  const bodyTag = document.body;

  // Limpa todas as classes de tema antes de aplicar a nova
  htmlTag.classList.remove('dark');
  bodyTag.classList.remove('theme-high-contrast', 'theme-light');
  bodyTag.style.filter = 'none';

  switch (themeValue) {
    case 'dark':
      htmlTag.classList.add('dark');
      break;
    case 'high-contrast':
      bodyTag.classList.add('theme-high-contrast');
      break;
    case 'light':
      bodyTag.classList.add('theme-light'); // Adicionamos o acionador do modo claro!
      break;
    case 'monochrome':
      bodyTag.style.filter = 'grayscale(100%)';
      break;
  }
}

// 3. ALTERNAR FONTE PARA DISLEXIA
function toggleReadableFont() {
  document.body.classList.toggle('readable-font');
}

// 4. LEITURA DE TELA (TEXT-TO-SPEECH)
let ttsEnabled = false;

function toggleSpeechReader() {
  ttsEnabled = !ttsEnabled;
  const statusText = document.getElementById('speechStatusText');
  
  if (ttsEnabled) {
    statusText.innerText = 'Leitor Ativado (Clique no texto)';
    document.getElementById('btnSpeechToggle').classList.replace('bg-pink-600', 'bg-green-600');
  } else {
    statusText.innerText = 'Ouvir Página (Voz)';
    document.getElementById('btnSpeechToggle').classList.replace('bg-green-600', 'bg-pink-600');
    window.speechSynthesis.cancel();
  }
}

document.body.addEventListener('click', (e) => {
  if (!ttsEnabled) return;
  if (e.target.closest('button') || e.target.closest('a')) return;
  
  const textToRead = e.target.innerText;
  if (textToRead && textToRead.trim() !== '') {
    readText(textToRead);
  }
});

function readText(text) {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  utterance.rate = 1.0;
  window.speechSynthesis.speak(utterance);
}

function readSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    readText(section.innerText);
  }
}

// 5. SOM IMERSIVO (BATIDAS DO CORAÇÃO)
let audioCtx;
let heartbeatInterval;

function toggleAudioImmerse() {
  const statusText = document.getElementById('audioStatusText');
  const btn = document.getElementById('btnAudioImmerse');

  if (heartbeatInterval) {
    clearInterval(heartbeatInterval);
    heartbeatInterval = null;
    statusText.innerText = 'Som de Batida (OFF)';
    btn.classList.replace('bg-green-600', 'bg-cyan-600');
    return;
  }

  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  statusText.innerText = 'Som de Batida (ON)';
  btn.classList.replace('bg-cyan-600', 'bg-green-600');

  heartbeatInterval = setInterval(() => {
    playOscillatorBeat(100, 0.1);
    setTimeout(() => playOscillatorBeat(120, 0.15), 250);
  }, 1000);
}

function playOscillatorBeat(freq, duration) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  
  gain.gain.setValueAtTime(1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// 6. LABORATÓRIO INTERATIVO: FILTROS DE VISÃO
function setVisionFilter(type) {
  const container = document.getElementById('spectrumContainer');
  const gradientBox = container.querySelector('.absolute.inset-0');
  
  const btnIds = ['btnFilterNormal', 'btnFilterProtan', 'btnFilterLow', 'btnFilterAchro'];
  
  btnIds.forEach(id => {
    const btn = document.getElementById(id);
    btn.className = 'px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm rounded-lg border border-slate-700 focus-accessible';
  });

  let activeBtnId;
  gradientBox.style.filter = 'none';

  switch (type) {
    case 'normal':
      activeBtnId = 'btnFilterNormal';
      break;
    case 'protanopia':
      activeBtnId = 'btnFilterProtan';
      gradientBox.style.filter = 'sepia(0.5) hue-rotate(-30deg) saturate(0.8)';
      break;
    case 'low-vision':
      activeBtnId = 'btnFilterLow';
      gradientBox.style.filter = 'blur(8px)';
      break;
    case 'achromatopsia':
      activeBtnId = 'btnFilterAchro';
      gradientBox.style.filter = 'grayscale(100%)';
      break;
  }

  const activeBtn = document.getElementById(activeBtnId);
  activeBtn.className = 'px-3 py-1.5 bg-yellow-500 text-black font-bold text-sm rounded-lg focus-accessible';
}
// 7. CARROSSEL DE IMAGENS (ESTAÇÃO 3)
let currentSlide = 0;
const totalSlides = 6;

function moveCarousel(direction) {
  currentSlide += direction;
  
  // Cria um "loop" (se passar da última, volta pra primeira)
  if (currentSlide < 0) currentSlide = totalSlides - 1;
  if (currentSlide >= totalSlides) currentSlide = 0;
  
  // Move o trilho de imagens
  const track = document.getElementById('carouselTrack');
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  // Atualiza as bolinhas indicadoras
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.getElementById(`dot-${i}`);
    if (i === currentSlide) {
      dot.className = 'w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#00ffff] transition-all';
    } else {
      dot.className = 'w-2.5 h-2.5 rounded-full bg-slate-600/80 border border-slate-400 transition-all';
    }
  }
}