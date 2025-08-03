// Grace Speech Website - Interactive JavaScript

// Word Morphing Animation for Hero Section
class WordMorpher {
    constructor(element, words, interval = 3000) {
        this.element = element;
        this.words = words;
        this.interval = interval;
        this.currentIndex = 0;
        this.isAnimating = false;
        
        this.init();
    }
    
    init() {
        if (this.element) {
            this.startMorphing();
        }
    }
    
    startMorphing() {
        setInterval(() => {
            if (!this.isAnimating) {
                this.morphToNext();
            }
        }, this.interval);
    }
    
    morphToNext() {
        this.isAnimating = true;
        const nextIndex = (this.currentIndex + 1) % this.words.length;
        const nextWord = this.words[nextIndex];
        
        // Fade out current word
        this.element.style.opacity = '0';
        this.element.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            // Change text
            this.element.textContent = nextWord;
            
            // Fade in new word
            this.element.style.opacity = '1';
            this.element.style.transform = 'translateY(0)';
            
            this.currentIndex = nextIndex;
            this.isAnimating = false;
        }, 300);
    }
}

// Smooth Scrolling
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Program Tabs Functionality
class ProgramTabs {
    constructor() {
        this.tabButtons = document.querySelectorAll('.tab-button');
        this.tabContents = document.querySelectorAll('.tab-content');
        
        this.init();
    }
    
    init() {
        this.tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const targetTab = e.target.getAttribute('data-tab');
                this.switchTab(targetTab);
            });
        });
    }
    
    switchTab(targetTab) {
        // Remove active class from all buttons and contents
        this.tabButtons.forEach(btn => btn.classList.remove('active'));
        this.tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        const activeButton = document.querySelector(`[data-tab="${targetTab}"]`);
        const activeContent = document.getElementById(targetTab);
        
        if (activeButton && activeContent) {
            activeButton.classList.add('active');
            activeContent.classList.add('active');
        }
    }
}

// Animated Statistics
class StatisticsAnimator {
    constructor() {
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateStatistics();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        const resultsSection = document.querySelector('.results-section');
        if (resultsSection) {
            observer.observe(resultsSection);
        }
    }
    
    animateStatistics() {
        // Animate circular progress bars
        const circles = document.querySelectorAll('.stat-circle');
        circles.forEach(circle => {
            const percent = circle.getAttribute('data-percent');
            this.animateCircle(circle, percent);
        });
        
        // Animate bar chart
        const bars = document.querySelectorAll('.bar-fill');
        bars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, 300);
        });
    }
    
    animateCircle(circle, percent) {
        const circumference = 2 * Math.PI * 52; // radius = 52 (120px diameter - 8px border)
        const offset = circumference - (percent / 100) * circumference;
        
        // Create SVG circle for animation
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '120');
        svg.setAttribute('height', '120');
        svg.style.position = 'absolute';
        svg.style.top = '0';
        svg.style.left = '0';
        svg.style.transform = 'rotate(-90deg)';
        
        const progressCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        progressCircle.setAttribute('cx', '60');
        progressCircle.setAttribute('cy', '60');
        progressCircle.setAttribute('r', '52');
        progressCircle.setAttribute('fill', 'none');
        progressCircle.setAttribute('stroke', '#aa7f61');
        progressCircle.setAttribute('stroke-width', '8');
        progressCircle.setAttribute('stroke-dasharray', circumference);
        progressCircle.setAttribute('stroke-dashoffset', circumference);
        
        svg.appendChild(progressCircle);
        circle.appendChild(svg);
        
        // Animate the circle
        setTimeout(() => {
            progressCircle.style.transition = 'stroke-dashoffset 1.5s ease-in-out';
            progressCircle.setAttribute('stroke-dashoffset', offset);
        }, 100);
    }
}

// Contact Form Handler
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.init();
    }
    
    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        }
    }
    
    handleSubmit() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = this.form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '전송 중...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual endpoint)
        setTimeout(() => {
            // Show success message
            this.showSuccessMessage();
            
            // Reset form
            this.form.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
        
        // Log form data (remove in production)
        console.log('Form submitted:', data);
    }
    
    showSuccessMessage() {
        // Create success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            background: #4CAF50;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            text-align: center;
            animation: fadeInUp 0.5s ease;
        `;
        successDiv.textContent = '문의가 성공적으로 전송되었습니다. 빠른 시일 내에 연락드리겠습니다.';
        
        // Insert after form
        this.form.parentNode.insertBefore(successDiv, this.form.nextSibling);
        
        // Remove after 5 seconds
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }
}

// Mobile Menu Handler
class MobileMenu {
    constructor() {
        this.toggle = document.querySelector('.mobile-menu-toggle');
        this.menu = document.querySelector('.nav-menu');
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        if (this.toggle) {
            this.toggle.addEventListener('click', () => {
                this.toggleMenu();
            });
        }
        
        // Close menu when clicking on links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.isOpen) {
                    this.toggleMenu();
                }
            });
        });
    }
    
    toggleMenu() {
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
            this.menu.style.display = 'flex';
            this.menu.style.flexDirection = 'column';
            this.menu.style.position = 'absolute';
            this.menu.style.top = '100%';
            this.menu.style.left = '0';
            this.menu.style.right = '0';
            this.menu.style.background = 'white';
            this.menu.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            this.menu.style.padding = '1rem';
            this.menu.style.zIndex = '999';
            this.toggle.classList.add('active');
        } else {
            this.menu.style.display = '';
            this.menu.style.flexDirection = '';
            this.menu.style.position = '';
            this.menu.style.top = '';
            this.menu.style.left = '';
            this.menu.style.right = '';
            this.menu.style.background = '';
            this.menu.style.boxShadow = '';
            this.menu.style.padding = '';
            this.toggle.classList.remove('active');
        }
    }
}

// Scroll Animation Handler
class ScrollAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, { threshold: 0.1 });
        
        // Observe all cards and sections
        const elements = document.querySelectorAll(`
            .diff-card, 
            .program-card, 
            .stat-card, 
            .case-card, 
            .step-card, 
            .option-card
        `);
        
        elements.forEach(el => observer.observe(el));
    }
}

// Header Scroll Effect
class HeaderScroll {
    constructor() {
        this.header = document.querySelector('.header');
        this.init();
    }
    
    init() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (this.header) {
                if (currentScrollY > 100) {
                    this.header.style.background = 'rgba(255, 255, 255, 0.95)';
                    this.header.style.boxShadow = '0 2px 20px rgba(6, 52, 46, 0.1)';
                } else {
                    this.header.style.background = 'rgba(255, 255, 255, 0.95)';
                    this.header.style.boxShadow = 'none';
                }
            }
            
            lastScrollY = currentScrollY;
        });
    }
}

// Personal Consultation Modal (placeholder function)
function openPersonalConsult() {
    alert('개인상담 예약 기능은 준비 중입니다. 02-1234-5678로 직접 연락해주세요.');
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize word morphing
    const morphingElement = document.getElementById('morphingText');
    if (morphingElement) {
        const words = ['소통력', '자신감', '리더십', '영향력', '성장'];
        new WordMorpher(morphingElement, words, 3000);
    }
    
    // Initialize other components
    new ProgramTabs();
    new StatisticsAnimator();
    new ContactForm();
    new MobileMenu();
    new ScrollAnimations();
    new HeaderScroll();
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Performance optimization: Lazy load animations
const createObserver = (callback, options = {}) => {
    return new IntersectionObserver(callback, {
        threshold: 0.1,
        rootMargin: '50px',
        ...options
    });
};

// Export functions for global access
window.scrollToContact = scrollToContact;
window.openPersonalConsult = openPersonalConsult;