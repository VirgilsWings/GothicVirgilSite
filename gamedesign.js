document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- change / add here ---------- */
const gamePieces = [
    { file: 'img/AccessoryDesign.png', title: 'Accessory System Upgrade Designs', para: 'These are some sketches I did for an idea I had about a bird metroidvania where youre a crow that wields a spellbook and fights bird gods' },
    { file: 'img/hsdemo.mp4', title: 'Heavenshatter Movement Demo', para: 'A linear level to test all of the early movement in my game. It quickly became very fun to etch away at that clock.' },
    { file: 'img/AWDemo.mp4', title: 'Amaterasus Wolf Final Level', para: 'The last level in a 1 week game jam I did, showing all of the features of it in one comprehensive level.' },
    { file: 'img/rkdemo.mp4', title: 'Revolver Katana Bullet Time Showcase', para: 'A brief movement shooter project I was playing around with. This showcases two features I implemented in combination - the time slow and chain bullet explosions.' }
];

const desktop = document.querySelector('.crunch-grid');
const gap = 20;
let z = 1;
const winState = new Map();

const winW = 340;
const winH = 220;
const cols = Math.floor(desktop.clientWidth / (winW + gap));
const rows = Math.floor(window.innerHeight / (winH + gap));
let pool = [];
for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) pool.push({ r, c });
pool = pool.sort(() => Math.random() - 0.5);

gamePieces.forEach((p, i) => {
    const slot = pool[i] || { r: 0, c: 0 };
    const startX = gap + slot.c * (winW + gap);

    /* -------- push below banner -------- */
    const bannerH = document.querySelector('.crt-header').offsetHeight;
    const startY = bannerH + gap + slot.r * (winH + gap);

    const win = document.createElement('div');
    win.className = 'win-window';
    win.style.left = startX + 'px';
    win.style.top = startY + 'px';
    win.style.width = winW + 'px';
    win.style.height = winH + 'px';
    win.innerHTML = `
  <div class="win-title"><span>${p.title}</span><div class="win-btn">✕</div></div>
  <div class="win-content">
    ${p.file.endsWith('.mp4')
            ? `<video muted loop autoplay class="win-media"><source src="${p.file}" type="video/mp4"></video>`
            : `<img loading="lazy" src="${p.file}" alt="${p.title}">`}
    <div class="win-txt">${p.para}</div>
  </div>
  <div class="resize-grip"></div>`;

    desktop.appendChild(win);
    winState.set(win, { left: startX, top: startY, width: winW, height: winH, scale: 1 });

    win.addEventListener('dblclick', () => zoomWindow(win));
    const head = win.querySelector('.win-title');
    head.addEventListener('mousedown', e => startDrag(e, win));
    const grip = win.querySelector('.resize-grip');
    grip.addEventListener('mousedown', e => startResize(e, win));
    win.querySelector('.win-btn').onclick = () => restoreWindow(win);
});

/* ======  functions  ====== */
function zoomWindow(win) {
    const st = winState.get(win);
    const vpW = window.innerWidth, vpH = window.innerHeight;
    win.style.transition = 'left .3s, top .3s, transform .3s';
    win.style.left = (vpW - st.width) / 2 + 'px';
    win.style.top = (vpH - st.height) / 2 - 40 + 'px';
    win.style.transform = 'scale(1.5)';
    win.style.zIndex = ++z;
}
function restoreWindow(win) {
    const st = winState.get(win);
    win.style.transition = 'left .3s, top .3s, transform .3s, width .3s, height .3s';
    win.style.left = st.left + 'px';
    win.style.top = st.top + 'px';
    win.style.transform = 'scale(1)';
    win.style.width = st.width + 'px';
    win.style.height = st.height + 'px';
    setTimeout(() => win.style.transition = '', 300);
}
function startDrag(e, win) {
    e.preventDefault();
    win.style.transition = '';
    win.style.zIndex = ++z;
    let dx = e.clientX - win.offsetLeft;
    let dy = e.clientY - win.offsetTop;
    function move(ev) {
        win.style.left = (ev.clientX - dx) + 'px';
        win.style.top = (ev.clientY - dy) + 'px';
    }
    function stop() {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', stop);
    }
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', stop);
}
function startResize(e, win) {
    e.preventDefault();
    win.style.transition = '';
    function doDrag(ev) {
        win.style.width = (ev.clientX - win.offsetLeft) + 'px';
        win.style.height = (ev.clientY - win.offsetTop) + 'px';
    }
    function stopDrag() {
        document.removeEventListener('mousemove', doDrag);
        document.removeEventListener('mouseup', stopDrag);
    }
    document.addEventListener('mousemove', doDrag);
    document.addEventListener('mouseup', stopDrag);
}
const toggle = document.getElementById('filterCheck');
toggle.addEventListener('change', () => {
    desktop.classList.toggle('no-filter', !toggle.checked);
});