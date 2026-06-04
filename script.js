// 1. Ícones
lucide.createIcons();

// 2. Menu Mobile (Hamburger)
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fechar menu ao clicar em link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Estilo para o menu mobile ativo (CSS injetado via JS para não poluir o CSS)
const style = document.createElement('style');
style.innerHTML = `
    @media (max-width: 767px) {
        .nav-links.active {
            display: flex; flex-direction: column; position: absolute;
            top: 72px; left: 0; right: 0; background: var(--creme);
            padding: 24px; border-bottom: 1px solid var(--borda-suave); gap: 16px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }
    }
`;
document.head.appendChild(style);

// 3. Scroll Suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) window.scrollTo({ top: target.offsetTop - 72, behavior: 'smooth' });
    });
});

// 4. Animação ao Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// 5. Contador Animado
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-number, .bs-number').forEach(counter => {
                if (counter.dataset.counted) return;
                counter.dataset.counted = 'true';
                const target = parseInt(counter.dataset.target);
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                const update = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(update);
                    } else {
                        counter.textContent = target;
                    }
                };
                update();
            });
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.agri-stats-col, .bento-stat-row').forEach(s => counterObserver.observe(s));

// 6. Timeline Horizontal - Arrastar com Mouse
const timelineWrapper = document.querySelector('.h-timeline-wrapper');
if (timelineWrapper) {
    let isDown = false;
    let startX;
    let scrollLeft;

    timelineWrapper.addEventListener('mousedown', (e) => {
        isDown = true;
        timelineWrapper.style.cursor = 'grabbing';
        startX = e.pageX - timelineWrapper.offsetLeft;
        scrollLeft = timelineWrapper.scrollLeft;
    });
    timelineWrapper.addEventListener('mouseleave', () => { isDown = false; timelineWrapper.style.cursor = 'grab'; });
    timelineWrapper.addEventListener('mouseup', () => { isDown = false; timelineWrapper.style.cursor = 'grab'; });
    timelineWrapper.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - timelineWrapper.offsetLeft;
        const walk = (x - startX) * 1.5;
        timelineWrapper.scrollLeft = scrollLeft - walk;
    });
}

// 7. Toast
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
}

document.getElementById('btnParticipar').addEventListener('click', () => {
    showToast('🌱 Que bom ter você! Juntos o ciclo continua.');
});