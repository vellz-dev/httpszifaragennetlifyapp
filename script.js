// LOADER
window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('hidden'), 2400));

// CURSOR GLOW & TRAIL
const glow = document.getElementById('cursorGlow');
const trail = document.getElementById('cursorTrail');
document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
});

// PARTICLES
(function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 12 + 's';
        p.style.width = p.style.height = (Math.random() * 6 + 2) + 'px';
        p.style.background = Math.random() > 0.5 ? '#FFD700' : '#00D4FF';
        container.appendChild(p);
    }
})();

// RIPPLE
document.querySelectorAll('.ripple-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// TOAST
function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toastMsg').innerText = msg || 'Berhasil!';
    t.style.opacity = '1';
    clearTimeout(t._hide);
    t._hide = setTimeout(() => t.style.opacity = '0', 2200);
}

// FORM WA
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nama = document.getElementById('fullName').value.trim();
    const panggilan = document.getElementById('nickName').value.trim();
    const umur = document.getElementById('age').value.trim();
    const kota = document.getElementById('city').value.trim();
    const alasan = document.getElementById('reason').value.trim();
    const pengalaman = document.getElementById('experience').value.trim() || 'Tidak ada';
    if (!nama || !panggilan || !umur || !kota || !alasan) { showToast('Harap isi semua data wajib!'); return; }
    const msg = `Halo Admin Crow V15.%0A%0ASaya ingin bergabung ke Marga Crow V15.%0A%0A📌 Data Saya:%0A• Nama : ${nama}%0A• Nama Panggilan : ${panggilan}%0A• Umur : ${umur}%0A• Kota : ${kota}%0A• Alasan Bergabung : ${alasan}%0A• Pengalaman : ${pengalaman}%0A%0AMohon informasi mengenai proses seleksi. Terima kasih.`;
    window.open(`https://wa.me/6285791115059?text=${msg}`, '_blank');
    showToast('Pesan WhatsApp terkirim!');
});

// COUNTDOWN (target 7 hari dari sekarang)
const target = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

function updateCountdown() {
    const now = new Date();
    const diff = Math.max(0, target - now);
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    document.getElementById('cdDays').textContent = String(d).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
    document.getElementById('cdMinutes').textContent = String(m).padStart(2, '0');
    document.getElementById('cdSeconds').textContent = String(s).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// COUNTER SCROLL
const counters = document.querySelectorAll('.number');
const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.dataset.count);
            let cur = 0;
            const step = target / 50;
            const update = () => {
                if (cur < target) { cur += step;
                    el.textContent = Math.floor(cur);
                    requestAnimationFrame(update); } else el.textContent = target;
            };
            update();
            counterObs.unobserve(el);
        }
    });
}, { threshold: 0.3 });
counters.forEach(c => counterObs.observe(c));

// SCROLL REVEAL
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
reveals.forEach(r => revealObs.observe(r));

// TESTIMONI SLIDER
let idx = 0;
const track = document.getElementById('testiTrack');
const items = track.querySelectorAll('.testi-item');
setInterval(() => { idx = (idx + 1) % items.length;
    track.style.transform = `translateX(-${idx * 100}%)`; }, 4200);

// FAQ
function toggleFaq(el) { el.parentElement.classList.toggle('active'); }

// MUSIC (simulasi)
let musicOn = false;

function toggleMusic() {
    musicOn = !musicOn;
    document.getElementById('musicToggle').innerHTML = musicOn ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
    showToast(musicOn ? 'Music ON' : 'Music OFF');
}