// ============================================================================
// SISTEMA DE PARTÍCULAS
// ============================================================================
const canvas = document.getElementById('particles-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 80;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    draw() {
        ctx.fillStyle = `rgba(0, 210, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

animateParticles();

// ============================================================================
// MOUSE GLOW EFFECT
// ============================================================================
const mouseGlow = document.getElementById('mouse-glow');

document.addEventListener('mousemove', (e) => {
    mouseGlow.style.left = e.clientX + 'px';
    mouseGlow.style.top = e.clientY + 'px';
});

// ============================================================================
// TYPEWRITER EFFECT
// ============================================================================
const typewriterElement = document.querySelector('.typewriter');
const typewriterTexts = [
    '> Desenvolvedor Web',
    '> Especialista em Linux',
    '> Entusiasta de Redes',
    '> Apaixonado por Segurança',
    '> Analista de Sistemas'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typewriter() {
    const currentText = typewriterTexts[textIndex];
    const displayText = isDeleting
        ? currentText.substring(0, charIndex - 1)
        : currentText.substring(0, charIndex + 1);

    typewriterElement.textContent = displayText + '|';

    if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => {
            isDeleting = true;
            typewriter();
        }, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typewriterTexts.length;
        setTimeout(typewriter, 500);
    } else {
        setTimeout(typewriter, isDeleting ? 50 : 100);
    }

    if (!isDeleting) charIndex++;
    else charIndex--;
}

typewriter();

// ============================================================================
// REVEAL ANIMATION ON SCROLL
// ============================================================================
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    },
    { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// ============================================================================
// TILT 3D EFFECT
// ============================================================================
function tiltCard(element, e) {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
}

function resetTilt(element) {
    element.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
}

document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => tiltCard(card, e));
    card.addEventListener('mouseleave', () => resetTilt(card));
});

// ============================================================================
// MENU MOBILE
// ============================================================================
const mobileBtn = document.getElementById('mobile-btn');
const navMenu = document.getElementById('nav-menu');

mobileBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ============================================================================
// SMOOTH SCROLL OFFSET PARA HEADER
// ============================================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================================================
// CONTADOR DE SKILLS COM ANIMAÇÃO
// ============================================================================
const skillCards = document.querySelectorAll('.skill-card');
const skills = ['HTML5', 'CSS3', 'JavaScript', 'Linux', 'Redes', 'Git', 'Firebase', 'Cybersegurança'];
const icons = ['🏗️', '🎨', '⚡', '🐧', '🌐', '📚', '🔥', '🔐'];

skillCards.forEach((card, index) => {
    card.innerHTML = `<div class="skill-icon">${icons[index]}</div><span>${skills[index]}</span>`;
});

// ============================================================================
// SCROLL PROGRESS BAR
// ============================================================================
const progressBar = document.createElement('div');
progressBar.className = 'progress-bar';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
});

// ============================================================================
// PARALLAX EFFECT NO HERO
// ============================================================================
const heroSection = document.querySelector('.hero-section');
window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
        if (heroSection) {
            heroSection.style.transform = `translateY(${window.scrollY * 0.5}px)`;
        }
    }
});