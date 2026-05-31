const { animate } = Motion;

const Q = [
    { t: "Мы внедрили ИИ в онбординг. Теперь форма сама подставляет имя пользователя — это квантовый скачок в UX.", s: "Chief AI Officer, SaaS-стартап" },
    { t: "ChatGPT написал нашу продуктовую стратегию на год. Назвали это AI-driven roadmap — и подняли Series A.", s: "Product Director, HealthTech" },
    { t: "Добавили слово «нейросеть» в питч-дек — оценка выросла втрое. Алгоритм работает безупречно.", s: "Founder, AI-first компания" },
    { t: "Наш алгоритм машинного обучения проанализировал 50 000 точек данных и рекомендует... кофе. Как обычно.", s: "Data Science Lead, E-commerce" },
    { t: "ИИ предсказал отток пользователей. Мы и без него знали — зато теперь есть дашборд и KPI закрыт.", s: "Head of Analytics, Fintech" },
    { t: "MVP с «ИИ» — это три if-else, ChatGPT в README и слово «intelligent» в заголовке лендинга.", s: "Senior Engineer, уставший" },
    { t: "Наш продукт использует передовые нейросети. Спойлер: Math.random() и уверенный голос на демо.", s: "CTO, Series B стартап" },
    { t: "Инвестор спросил, есть ли у нас ИИ. Мы сказали «да». Инвестор доволен. Мы тоже. Все счастливы.", s: "Co-founder, somewhere in Silicon Valley" },
    { t: "ИИ-ассистент проанализировал 10 000 метрик и выдал: «Сделайте UI получше». Спасибо, капитан очевидность.", s: "Product Manager, B2B SaaS" },
    { t: "Персонализируем опыт с помощью ИИ. Показываем всем одно и то же — но это «адаптивный контент».", s: "Growth Lead, Marketplace" },
    { t: "Синергия блокчейна, ИИ и метавселенной — это CRUD-приложение с красивым лендингом и $10M seed.", s: "VC Partner, наблюдающий за этим уже 10 лет" },
    { t: "Провели A/B тест с ИИ и без. Победил вариант без ИИ. Внедрили ИИ. Это и есть data-driven culture.", s: "VP Product, Enterprise SaaS" },
    { t: "Product-led growth + AI = мы отправляем письмо, когда пользователь забывает пароль. С промптом.", s: "PLG Strategist, B2C" },
    { t: "Автоматизировали 80% процессов с помощью ИИ. Оставшиеся 20% — это и есть весь наш настоящий продукт.", s: "Ops Director, Scale-up" },
    { t: "Не просто делаем фичи — формируем AI-driven culture через data-informed decisions в экосистеме ценностей.", s: "Chief Synergy Officer" },
    { t: "Пользователь нажал кнопку. ИИ обработал. Кнопка сработала. ROI: ×47. Масштабируется. Смотрите питч.", s: "Demo Day Presenter" },
    { t: "Наш ИИ обучен на миллионах точек данных. Точки данных — письма пользователей «ваш сайт снова сломан».", s: "ML Engineer, честный" },
    { t: "Раньше это называлось «автозаполнение». Теперь — «AI-powered predictive input experience». Раунд поднят.", s: "Rebranding Specialist, всегда" },
];

let cur = 0;
let genCount = 1;

const qtEl = document.getElementById('qt');
const srcEl = document.getElementById('src');
const numEl = document.getElementById('num');
const btnEl = document.getElementById('btn');
const barEl = document.getElementById('bar');
const sGenEl = document.getElementById('s-gen');

const pad = i => String(i + 1).padStart(2, '0');

function setQuote(i) {
    numEl.textContent = `${pad(i)} / ${Q.length}`;
    qtEl.textContent = Q[i].t;
    srcEl.textContent = `AI Wisdom™ Neural Engine · ${Q[i].s}`;
}

function next() {
    btnEl.disabled = true;
    barEl.style.transition = 'none';
    barEl.style.width = '0';

    requestAnimationFrame(() => requestAnimationFrame(() => {
        barEl.style.transition = 'width 0.55s ease';
        barEl.style.width = '100%';
    }));

    animate(btnEl, { scale: [1, 0.95, 1] }, { duration: 0.22 });

    animate(qtEl, { opacity: [1, 0], y: [0, -18] }, { duration: 0.2, easing: 'ease-in' })
        .finished.then(() => {
            let n;
            do { n = Math.floor(Math.random() * Q.length); } while (n === cur && Q.length > 1);
            cur = n;
            genCount++;
            sGenEl.textContent = genCount;
            setQuote(cur);
            animate(qtEl, { opacity: [0, 1], y: [18, 0] }, { duration: 0.32, easing: 'ease-out' });
            setTimeout(() => {
                barEl.style.transition = 'width 0.35s ease';
                barEl.style.width = '0';
                btnEl.disabled = false;
            }, 420);
        });
}

btnEl.addEventListener('click', next);

document.addEventListener('keydown', e => {
    if ((e.code === 'Space' || e.code === 'ArrowRight') && !btnEl.disabled) {
        e.preventDefault();
        next();
    }
});

const copyBtn = document.getElementById('copyBtn');

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(Q[cur].t).then(() => {
        copyBtn.textContent = '✓ Скопировано';
        copyBtn.classList.add('copied');
        setTimeout(() => {
            copyBtn.textContent = '⎘ Скопировать';
            copyBtn.classList.remove('copied');
        }, 2000);
    });
});

let titleClicks = 0;
const titleMainEl = document.querySelector('.title-main');
const eggEl = document.getElementById('egg');

titleMainEl.addEventListener('click', () => {
    titleClicks++;
    if (titleClicks >= 5) {
        titleClicks = 0;
        eggEl.classList.add('visible');
        animate('#egg', { opacity: [0, 1], y: [16, 0] }, { duration: 0.4, easing: 'ease-out' });
        setTimeout(() => {
            animate('#egg', { opacity: [1, 0] }, { duration: 0.35, easing: 'ease-in' })
                .finished.then(() => eggEl.classList.remove('visible'));
        }, 4500);
    }
});

function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const colors = [
        'rgba(0,229,255,',
        'rgba(255,0,128,',
        'rgba(144,0,255,',
        'rgba(0,255,157,',
    ];

    const pts = Array.from({ length: 65 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.3,
        vy: Math.random() * 0.35 + 0.08,
        vx: (Math.random() - 0.5) * 0.2,
        a: Math.random() * 0.35 + 0.06,
        color: colors[Math.floor(Math.random() * colors.length)],
        phase: Math.random() * Math.PI * 2,
    }));

    function draw(t) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pts.forEach(p => {
            const alpha = p.a * (0.7 + 0.3 * Math.sin(t * 0.001 + p.phase));
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `${p.color}${alpha.toFixed(2)})`;
            ctx.fill();
            p.y -= p.vy;
            p.x += p.vx;
            if (p.y < -4) { p.y = canvas.height + 4; p.x = Math.random() * canvas.width; }
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
        });
        requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
}

function init() {
    cur = Math.floor(Math.random() * Q.length);
    setQuote(cur);
    initParticles();

    animate('.badge', { opacity: [0, 1], y: [-10, 0] }, { duration: 0.5, delay: 0.1, easing: 'ease-out' });
    animate('.title', { opacity: [0, 1], y: [-18, 0] }, { duration: 0.6, delay: 0.28, easing: 'ease-out' });
    animate('.card-wrap', { opacity: [0, 1], y: [28, 0] }, { duration: 0.65, delay: 0.5, easing: 'ease-out' });
    animate('#btn', { opacity: [0, 1], y: [16, 0] }, { duration: 0.55, delay: 0.72, easing: 'ease-out' });
    animate('.stats', { opacity: [0, 1] }, { duration: 0.55, delay: 0.92, easing: 'ease-out' });
    animate('#keyHint', { opacity: [0, 1] }, { duration: 0.55, delay: 1.1, easing: 'ease-out' });
}

init();
