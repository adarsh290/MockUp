/**
 * FandomVerse Cinematic Homepage Logic
 */

/* ─── STATE & ELEMENTS ────────────────────────────── */
const state = {
    scrollY: 0,
    wHeight: window.innerHeight,
    wWidth: window.innerWidth,
    dragonSpawned: false,
    fireActive: false
};

const elements = {
    navbar: document.getElementById('main-nav'),
    parallaxMap: document.getElementById('parallax-map'),
    mainDragon: document.getElementById('main-dragon-container'),
    bgDragon: document.getElementById('bg-dragon-container'),
    fireBreath: document.getElementById('fire'),
    heroTitle: document.getElementById('main-title'),
    heroTextContainer: document.getElementById('hero-text-content'),
    pulseOverlay: document.getElementById('dragon-presence-pulse'),
    particleContainer: document.getElementById('particle-container'),
    cards: document.querySelectorAll('.show-card')
};

/* ─── PARTICLE SYSTEM (Types A, B, C) ─────────────── */
function initParticles() {
    if (!elements.particleContainer) return;
    
    // Base counts
    const counts = { a: 40, b: 15, c: 5 };
    
    function createParticle(typeClass) {
        const p = document.createElement('div');
        p.classList.add('fire-particle', typeClass);
        
        // Randomize
        p.style.left = Math.random() * 100 + '%';
        
        // Drift and Speed based on type
        let maxDrift, minDur, maxDur;
        if (typeClass === 'particle-type-a') {
            maxDrift = 30; minDur = 3; maxDur = 6;
            p.style.setProperty('--start-opacity', (0.6 + Math.random() * 0.4).toFixed(2));
        } else if (typeClass === 'particle-type-b') {
            maxDrift = 60; minDur = 4; maxDur = 8;
            p.style.setProperty('--start-opacity', (0.8 + Math.random() * 0.2).toFixed(2));
        } else {
            maxDrift = 15; minDur = 8; maxDur = 15; // Cinders are slow
            p.style.setProperty('--start-opacity', (0.5 + Math.random() * 0.4).toFixed(2));
        }
        
        p.style.setProperty('--drift', ((Math.random() * 2 - 1) * maxDrift) + 'px');
        p.style.animationDuration = (minDur + Math.random() * (maxDur - minDur)).toFixed(2) + 's';
        p.style.animationDelay = -(Math.random() * maxDur).toFixed(2) + 's';
        
        elements.particleContainer.appendChild(p);
    }
    
    for(let i=0; i<counts.a; i++) createParticle('particle-type-a');
    for(let i=0; i<counts.b; i++) createParticle('particle-type-b');
    for(let i=0; i<counts.c; i++) createParticle('particle-type-c');
}

/* ─── SCROLL LOOP (requestAnimationFrame) ─────────── */
function renderLogic() {
    const y = state.scrollY;
    
    // 1. Navbar Transparency
    if (y > 50) {
        elements.navbar.classList.add('scrolled');
    } else {
        elements.navbar.classList.remove('scrolled');
    }
    
    // 2. Parallax Map (Layer 2)
    // Moves slightly upward as you scroll down
    elements.parallaxMap.style.transform = `translateY(${(y * 0.3).toFixed(2)}px)`;
    
    // 3. MAIN DRAGON FLIGHT LOGIC
    // As user scrolls DOWN from 0 to 300px, dragon flies right to left
    if (y > 0 && y < 600) {
        // Pulse effect right as it enters
        if (!state.dragonSpawned && y > 10) {
            state.dragonSpawned = true;
            elements.pulseOverlay.classList.add('pulse-active');
            setTimeout(() => elements.pulseOverlay.classList.remove('pulse-active'), 200);
        } else if (y <= 10) {
            state.dragonSpawned = false;
        }

        // Calculate Position: X starts off right, moves left fast.
        const dragonX = state.wWidth - (y * 3.5);
        // Y: 100px base + (scroll * 0.3)
        const dragonY = 100 + (y * 0.3);
        // Rotate: -5deg to -15deg
        let rotation = -5 - (y * 0.033); 
        if (rotation < -15) rotation = -15;
        
        elements.mainDragon.style.transform = `translate(${dragonX.toFixed(2)}px, ${dragonY.toFixed(2)}px) rotate(${rotation.toFixed(2)}deg)`;
        
        // 4. FIRE BREATH LOGIC
        // Active when dragon crosses center (y between 80 and 180)
        if (y > 80 && y < 180) {
            elements.fireBreath.style.opacity = '1';
            elements.heroTitle.classList.add('lit');
            document.body.classList.add('fire-active');
            state.fireActive = true;
        } else {
            elements.fireBreath.style.opacity = '0';
            elements.heroTitle.classList.remove('lit');
            document.body.classList.remove('fire-active');
            state.fireActive = false;
        }
        
    } else if (y === 0) {
        // Reset
        elements.mainDragon.style.transform = `translate(${state.wWidth + 200}px, 100px) rotate(-5deg)`;
        elements.fireBreath.style.opacity = '0';
        elements.heroTitle.classList.remove('lit');
        document.body.classList.remove('fire-active');
        state.dragonSpawned = false;
    }
    
    // 5. Hero Title FADE OUT logic
    if (y > 200 && y < 600) {
        const opacity = Math.max(0, 1 - ((y - 200) / 200));
        const scale = Math.max(0.8, 1 - ((y - 200) / 1000));
        elements.heroTextContainer.style.opacity = opacity.toFixed(2);
        elements.heroTextContainer.style.transform = `scale(${scale.toFixed(3)})`;
    } else if (y <= 200) {
        elements.heroTextContainer.style.opacity = "1";
        elements.heroTextContainer.style.transform = "scale(1)";
    }

    // 6. Smaller Background Dragon Logic
    // Triggers between 150px and 400px scroll
    if (y > 150 && y < 700) {
        // Slower movement, smaller scale
        const bgDragX = state.wWidth - ((y - 150) * 1.5);
        const bgDragY = 50 - ((y - 100) * 0.1);
        
        elements.bgDragon.style.transform = `translate(${bgDragX.toFixed(2)}px, ${bgDragY.toFixed(2)}px) scale(0.6)`;
        elements.bgDragon.style.opacity = '0.8';
    } else if (y <= 150) {
        elements.bgDragon.style.opacity = '0';
        elements.bgDragon.style.transform = `translate(${state.wWidth + 200}px, 50px)`;
    }
    
    // 7. CARD REVEAL LOGIC
    // We reveal cards stagger style when scroll Y > 250
    if (y > 250) {
        elements.cards.forEach((card, index) => {
            const triggerPoint = 320 + (index * 40); // 320, 360, 400 as per requested
            if (y > triggerPoint) {
                card.classList.add('revealed');
            } else {
                card.classList.remove('revealed');
            }
        });
    } else {
        elements.cards.forEach(card => card.classList.remove('revealed'));
    }
}

/* ─── EVENT LISTENERS ─────────────────────────────── */
let ticking = false;

function onScroll() {
    state.scrollY = window.scrollY;
    if (!ticking) {
        window.requestAnimationFrame(() => {
            renderLogic();
            ticking = false;
        });
        ticking = true;
    }
}

function onResize() {
    state.wHeight = window.innerHeight;
    state.wWidth = window.innerWidth;
    renderLogic();
}

/* ─── INIT ────────────────────────────────────────── */
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onResize, { passive: true });

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    
    // Start navbar active state listener
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
        });
    });

    // Timeline Scroll Observer
    const timelineCards = document.querySelectorAll('.timeline-card-wrapper');
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scrolled-in');
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
    
    timelineCards.forEach(card => timelineObserver.observe(card));

    // Initial render
    state.scrollY = window.scrollY;
    onResize(); // Set initial dimensions and render
});
