document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animatedElements = document.querySelectorAll('.glass-card, .story-block, .vfx-item, .character-img, .character-info');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Add visible class styles dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Glitch Text Effect (Simple random skew)
    const glitchText = document.querySelector('.glitch-text');
    if (glitchText) {
        setInterval(() => {
            if (Math.random() > 0.95) {
                glitchText.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
                setTimeout(() => {
                    glitchText.style.transform = 'none';
                }, 100);
            }
        }, 2000);
    }

    // Video Modal Logic
    const modal = document.getElementById('videoModal');
    const btn = document.getElementById('openVideoBtn');
    const closeBtn = document.querySelector('.close-modal');
    const iframe = document.getElementById('vimeoPlayer');
    const videoUrl = "https://player.vimeo.com/video/1137923400?autoplay=1&title=0&byline=0&portrait=0";

    if (btn && modal && iframe) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
            iframe.src = videoUrl;
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            iframe.src = ""; // Stop video
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                iframe.src = ""; // Stop video
            }
        });
    }
});
