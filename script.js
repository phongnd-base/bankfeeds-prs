// Slide Management
class SlidePresentation {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = document.querySelectorAll('.slide').length;
        this.slides = document.querySelectorAll('.slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.isAnimating = false;
        
        // Touch support
        this.touchStartX = 0;
        this.touchEndX = 0;
        
        this.init();
    }
    
    init() {
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => this.prevSlide());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
                e.preventDefault();
                this.nextSlide();
            } else if (e.key === 'Home') {
                this.goToSlide(1);
            } else if (e.key === 'End') {
                this.goToSlide(this.totalSlides);
            }
        });
        
        // Indicator clicks
        this.indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                const slideNum = parseInt(indicator.dataset.slide);
                this.goToSlide(slideNum);
            });
        });
        
        // Touch events for mobile
        const slidesWrapper = document.getElementById('slidesWrapper');
        slidesWrapper.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        });
        
        slidesWrapper.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        });
        
        // Mouse wheel navigation - DISABLED
        // let wheelTimeout;
        // document.addEventListener('wheel', (e) => {
        //     if (wheelTimeout) return;
        //     
        //     if (e.deltaY > 0) {
        //         this.nextSlide();
        //     } else if (e.deltaY < 0) {
        //         this.prevSlide();
        //     }
        //     
        //     wheelTimeout = setTimeout(() => {
        //         wheelTimeout = null;
        //     }, 1000);
        // }, { passive: true });
        
        // Update initial state
        this.updateUI();
    }
    
    handleSwipe() {
        const swipeThreshold = 50;
        const diff = this.touchStartX - this.touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - next slide
                this.nextSlide();
            } else {
                // Swiped right - previous slide
                this.prevSlide();
            }
        }
    }
    
    nextSlide() {
        if (this.isAnimating) return;
        
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlides();
        }
    }
    
    prevSlide() {
        if (this.isAnimating) return;
        
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlides();
        }
    }
    
    goToSlide(slideNum) {
        if (this.isAnimating || slideNum === this.currentSlide) return;
        
        if (slideNum >= 1 && slideNum <= this.totalSlides) {
            this.currentSlide = slideNum;
            this.updateSlides();
        }
    }
    
    updateSlides() {
        this.isAnimating = true;
        
        this.slides.forEach((slide, index) => {
            const slideNum = index + 1;
            
            slide.classList.remove('active', 'prev');
            
            if (slideNum === this.currentSlide) {
                slide.classList.add('active');
            } else if (slideNum < this.currentSlide) {
                slide.classList.add('prev');
            }
        });
        
        this.updateUI();
        
        // Reset animation lock after transition
        setTimeout(() => {
            this.isAnimating = false;
        }, 600);
    }
    
    updateUI() {
        // Update slide counter
        document.getElementById('currentSlide').textContent = this.currentSlide;
        document.getElementById('totalSlides').textContent = this.totalSlides;
        
        // Update progress bar
        const progress = (this.currentSlide / this.totalSlides) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
        
        // Update indicators
        this.indicators.forEach(indicator => {
            const slideNum = parseInt(indicator.dataset.slide);
            if (slideNum === this.currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
        
        // Update navigation buttons state
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        prevBtn.style.opacity = this.currentSlide === 1 ? '0.5' : '1';
        prevBtn.style.cursor = this.currentSlide === 1 ? 'not-allowed' : 'pointer';
        
        nextBtn.style.opacity = this.currentSlide === this.totalSlides ? '0.5' : '1';
        nextBtn.style.cursor = this.currentSlide === this.totalSlides ? 'not-allowed' : 'pointer';
    }
}

// Particle Background Effect (Optional Enhancement)
class ParticleBackground {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;
        this.mouse = { x: 0, y: 0 };
        
        this.init();
    }
    
    init() {
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '0';
        this.canvas.style.opacity = '0.3';
        
        document.querySelector('.presentation-container').prepend(this.canvas);
        
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 3 + 1,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        // Draw connections
        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / 150)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Auto-play functionality (Optional)
class AutoPlay {
    constructor(presentation, interval = 5000) {
        this.presentation = presentation;
        this.interval = interval;
        this.timer = null;
        this.isPlaying = false;
    }
    
    start() {
        if (this.isPlaying) return;
        
        this.isPlaying = true;
        this.timer = setInterval(() => {
            if (this.presentation.currentSlide < this.presentation.totalSlides) {
                this.presentation.nextSlide();
            } else {
                this.stop();
            }
        }, this.interval);
    }
    
    stop() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
            this.isPlaying = false;
        }
    }
    
    toggle() {
        if (this.isPlaying) {
            this.stop();
        } else {
            this.start();
        }
    }
}

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main presentation
    const presentation = new SlidePresentation();
    
    // Initialize particle background (optional)
    const particles = new ParticleBackground();
    
    // Auto-play (optional - uncomment to enable)
    // const autoPlay = new AutoPlay(presentation, 7000);
    // autoPlay.start();
    
    // Add keyboard shortcut for auto-play toggle (press 'A')
    // document.addEventListener('keydown', (e) => {
    //     if (e.key === 'a' || e.key === 'A') {
    //         autoPlay.toggle();
    //     }
    // });
    
    // Add fullscreen toggle (press 'F')
    document.addEventListener('keydown', (e) => {
        if (e.key === 'f' || e.key === 'F') {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        }
    });
    
    // Prevent context menu
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Log initialization
    console.log('🎉 Bank Feeds Presentation Initialized!');
    console.log('📊 Total Slides:', presentation.totalSlides);
    console.log('⌨️  Keyboard Controls:');
    console.log('   ← / → : Navigate slides');
    console.log('   Space : Next slide');
    console.log('   Home / End : First / Last slide');
    console.log('   F : Toggle fullscreen');
});

// Add visibility change handling
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations when tab is visible
        document.body.style.animationPlayState = 'running';
    }
});
