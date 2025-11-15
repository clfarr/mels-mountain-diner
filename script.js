// Smooth Navigation
document.addEventListener('DOMContentLoaded', () => {
    // Navigation functionality
    const navDots = document.querySelectorAll('.nav-dot');
    const sections = document.querySelectorAll('.section');

    // Smooth scroll to section
    navDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = dot.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });

                // Update active nav
                navDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');

                // Update active section
                sections.forEach(s => s.classList.remove('active'));
                targetSection.classList.add('active');
            }
        });
    });

    // Intersection Observer for sections
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Update nav
                const sectionId = entry.target.getAttribute('id');
                navDots.forEach(dot => {
                    if (dot.getAttribute('href') === `#${sectionId}`) {
                        navDots.forEach(d => d.classList.remove('active'));
                        dot.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Jukebox functionality
    const jukeButtons = document.querySelectorAll('.juke-btn');
    const nowPlaying = document.getElementById('nowPlaying');
    const vinyl = document.getElementById('vinyl');

    let currentlyPlaying = false;
    let playTimeout;

    jukeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const songName = btn.getAttribute('data-song');
            const buttonCode = btn.textContent;

            // Clear any existing timeout
            if (playTimeout) {
                clearTimeout(playTimeout);
            }

            // Update display
            nowPlaying.textContent = `♪ Now Playing: ${songName} ♪`;

            // Add spinning animation
            vinyl.classList.add('playing');

            // Button flash effect
            btn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                btn.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    btn.style.transform = 'scale(1)';
                }, 200);
            }, 100);

            // Stop after 5 seconds
            playTimeout = setTimeout(() => {
                vinyl.classList.remove('playing');
                nowPlaying.textContent = '♪ Select a Song! ♪';
            }, 5000);
        });
    });

    // Easter egg: Konami code for special effect
    let konamiCode = [];
    const konamiPattern = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // up up down down left right left right B A

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.keyCode);
        konamiCode = konamiCode.slice(-10);

        if (konamiCode.join(',') === konamiPattern.join(',')) {
            activateDiscoMode();
        }
    });

    // Disco mode easter egg
    function activateDiscoMode() {
        const body = document.body;
        const originalBg = body.style.background;

        let colorIndex = 0;
        const colors = ['#ff1493', '#00d4ff', '#39ff14', '#ff6b6b', '#ffd700'];

        const discoInterval = setInterval(() => {
            body.style.background = colors[colorIndex];
            colorIndex = (colorIndex + 1) % colors.length;
        }, 200);

        // Show message
        const message = document.createElement('div');
        message.textContent = '🕺 DISCO MODE ACTIVATED! 💃';
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 3rem;
            color: white;
            text-shadow: 0 0 20px #ff1493;
            z-index: 10000;
            font-family: 'Pacifico', cursive;
            text-align: center;
            pointer-events: none;
        `;
        document.body.appendChild(message);

        // Stop after 5 seconds
        setTimeout(() => {
            clearInterval(discoInterval);
            body.style.background = originalBg;
            message.remove();
        }, 5000);
    }

    // Parallax effect for bubbles
    document.addEventListener('mousemove', (e) => {
        const bubbles = document.querySelectorAll('.bubble');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        bubbles.forEach((bubble, index) => {
            const speed = (index + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 20;
            const y = (mouseY - 0.5) * speed * 20;

            bubble.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // Add click sound effect (visual feedback)
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
            createClickRipple(e.pageX, e.pageY);
        }
    });

    function createClickRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 20, 147, 0.8), transparent);
            border: 2px solid var(--neon-pink);
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 9999;
            animation: ripple-effect 0.6s ease-out;
        `;

        document.body.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-effect {
            0% {
                width: 20px;
                height: 20px;
                opacity: 1;
            }
            100% {
                width: 100px;
                height: 100px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Menu plate hover effect - make them "wobble"
    const menuPlates = document.querySelectorAll('.menu-plate');
    menuPlates.forEach(plate => {
        plate.addEventListener('mouseenter', () => {
            plate.style.animation = 'wobble 0.5s ease-in-out';
        });

        plate.addEventListener('animationend', () => {
            plate.style.animation = '';
        });
    });

    // Add wobble animation
    const wobbleStyle = document.createElement('style');
    wobbleStyle.textContent = `
        @keyframes wobble {
            0%, 100% { transform: rotate(0deg) scale(1); }
            25% { transform: rotate(-5deg) scale(1.05); }
            50% { transform: rotate(5deg) scale(1.1); }
            75% { transform: rotate(-3deg) scale(1.05); }
        }
    `;
    document.head.appendChild(wobbleStyle);

    // Scroll indicator
    const arrow = document.querySelector('.arrow-down');
    if (arrow) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 200) {
                arrow.style.opacity = '0';
            } else {
                arrow.style.opacity = '1';
            }
        });
    }

    // Chrome circle reflection effect
    const chromeCircles = document.querySelectorAll('.chrome-circle, .feature-bubble, .info-oval');
    chromeCircles.forEach(circle => {
        circle.addEventListener('mousemove', (e) => {
            const rect = circle.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const angleX = (y - centerY) / 10;
            const angleY = (centerX - x) / 10;

            circle.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
        });

        circle.addEventListener('mouseleave', () => {
            circle.style.transform = '';
        });
    });

    console.log('🍔 Welcome to Mel\'s Mountain Diner! 🎵');
    console.log('💡 Tip: Try the Konami code for a surprise! (↑ ↑ ↓ ↓ ← → ← → B A)');
});
