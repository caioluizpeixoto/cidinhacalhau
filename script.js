// ===================================
// Page Load Animation
// ===================================
function initPageLoadAnimation() {
    document.body.classList.add('page-loaded');

    const heroElements = [
        '.location-badge',
        '.hero-name',
        '.hero-title',
        '.profile-image',
        '.hero-tagline',
        '.cta-buttons'
    ];

    heroElements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            setTimeout(() => {
                element.classList.add('fade-in-up');
            }, index * 150);
        }
    });
}

// ===================================
// Hero Background Animation
// ===================================
function initHeroAnimation() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = `rgba(232, 196, 104, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createParticles() {
        const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        particles.forEach((particleA, indexA) => {
            particles.slice(indexA + 1).forEach(particleB => {
                const dx = particleA.x - particleB.x;
                const dy = particleA.y - particleB.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.strokeStyle = `rgba(232, 196, 104, ${0.1 * (1 - distance / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particleA.x, particleA.y);
                    ctx.lineTo(particleB.x, particleB.y);
                    ctx.stroke();
                }
            });
        });

        animationId = requestAnimationFrame(animate);
    }

    createParticles();
    animate();

    window.addEventListener('beforeunload', () => {
        cancelAnimationFrame(animationId);
    });
}

// ===================================
// Carousel Functionality
// ===================================
class Carousel {
    constructor(trackId, prevBtnId, nextBtnId) {
        this.track = document.getElementById(trackId);
        this.prevBtn = document.getElementById(prevBtnId);
        this.nextBtn = document.getElementById(nextBtnId);
        this.scrollAmount = 350;

        this.init();
    }

    init() {
        if (!this.track || !this.prevBtn || !this.nextBtn) return;

        this.prevBtn.addEventListener('click', () => this.scroll(-1));
        this.nextBtn.addEventListener('click', () => this.scroll(1));

        let startX = 0;
        let scrollLeft = 0;

        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX;
            scrollLeft = this.track.scrollLeft;
        });

        this.track.addEventListener('touchmove', (e) => {
            const x = e.touches[0].pageX;
            const walk = (startX - x) * 2;
            this.track.scrollLeft = scrollLeft + walk;
        });
    }

    scroll(direction) {
        const scrollDistance = this.scrollAmount * direction;
        this.track.scrollBy({
            left: scrollDistance,
            behavior: 'smooth'
        });
    }
}

// ===================================
// Contact Links Configuration
// ===================================
function setupContactLinks() {
    const whatsappNumber = '5519993356241';
    const whatsappMessage = encodeURIComponent('Olá! Gostaria de agendar um horário.');
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    document.getElementById('btnWhatsApp')?.setAttribute('href', whatsappUrl);
    document.getElementById('ctaWhatsApp')?.setAttribute('href', whatsappUrl);

    const instagramHandle = 'cidinhacalhau';
    const instagramUrl = `https://instagram.com/${instagramHandle}`;

    document.getElementById('btnInstagram')?.setAttribute('href', instagramUrl);
    document.getElementById('ctaInstagram')?.setAttribute('href', instagramUrl);

    const locationUrl = 'https://share.google/4OJluSvGH0TSUb5RM';
    document.getElementById('ctaLocation')?.setAttribute('href', locationUrl);
}

// ===================================
// Smooth Scroll Enhancement
// ===================================
function enhanceSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ===================================
// Intersection Observer for Animations
// ===================================
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .quality-item, .result-card, .metodo-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===================================
// Initialize Everything
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initPageLoadAnimation();
    initHeroAnimation();

    new Carousel('servicesTrack', 'servicesPrev', 'servicesNext');
    new Carousel('resultsTrack', 'resultsPrev', 'resultsNext');
    new Carousel('metodoTrack', 'metodoPrev', 'metodoNext');

    setupContactLinks();
    enhanceSmoothScroll();
    setupScrollAnimations();

    console.log('✨ Cidinha Calhau Hair Designer loaded successfully!');
});
