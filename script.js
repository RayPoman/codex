// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');
const downloadCvBtn = document.getElementById('download-cv');

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 2500);
});

// Navigation Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate skill bars
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

// Observe sections for animations
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.classList.add('animate-in');
    observer.observe(section);
});

// Skill Bar Animations
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
        setTimeout(() => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        }, index * 200);
    });
}

// Contact Form Handling
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Create mailto link
    const mailtoLink = `mailto:kgothatsomashaba27@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    
    // Open default email client
    window.location.href = mailtoLink;
    
    // Show success message
    showNotification('Email client opened! Please send your message.', 'success');
    
    // Reset form
    contactForm.reset();
});

// Download CV Functionality
downloadCvBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Create a simple CV content
    const cvContent = `
KGOTHATSO ELIAS MASHABA
Computer Science Graduate

Contact Information:
Phone: 082 931 9553
Email: kgothatsomashaba27@gmail.com
Location: Pretoria North, South Africa
GitHub: https://github.com/codex-kg

CAREER OBJECTIVE:
I am a final-year Diploma in Computer Science student at Tshwane University of Technology, eager to apply my skills in real-world environments. Passionate about software development and problem-solving, I am looking to grow in a dynamic tech environment where I can contribute and learn.

TECHNICAL SKILLS:
• Frontend Development: React, HTML/CSS, JavaScript
• Backend Development: Node.js, Firebase
• Database Design and Management
• Software Development and Problem-solving

PROJECTS:
Job Matching Platform
• Developed a job-matching web application to connect job seekers with small businesses
• Used React for the frontend and Node.js with Firebase for backend and authentication
• Features include user authentication, job posting, application tracking, and real-time notifications

LANGUAGES:
• English – Fluent
• Setswana – Fluent  
• Sepedi – Fluent

REFERENCES:
Terrence Spencer
Supervisor at Count It
Phone: 079 510 7227
    `;
    
    // Create and download file
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Kgothatso_Mashaba_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('CV downloaded successfully!', 'success');
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Typing Effect for Hero Section
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect after loading
window.addEventListener('load', () => {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-subtitle');
        if (heroTitle) {
            const originalText = heroTitle.textContent;
            typeWriter(heroTitle, originalText, 80);
        }
    }, 3000);
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Project Card Interactions
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    // Add floating animation on load
    card.style.animation = `float 6s ease-in-out infinite ${Math.random() * 2}s`;
    
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.02)';
        card.style.animation = 'none'; // Stop floating when hovering
        
        // Add glow effect
        card.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.3)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        
        // Resume floating animation
        card.style.animation = `float 6s ease-in-out infinite ${Math.random() * 2}s`;
    });
});

// Dynamic Year in Footer
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer-text p');
if (footerText) {
    footerText.innerHTML = footerText.innerHTML.replace('2025', currentYear);
}

// Scroll to Top Functionality
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide scroll button
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    // Scroll to top functionality
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'translateY(-3px) scale(1.1)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'translateY(0) scale(1)';
    });
}

// Initialize scroll to top button
createScrollToTopButton();

// Add loading animation to buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation
const rippleStyles = document.createElement('style');
rippleStyles.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyles);

// Add mouse tracking effect
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create trailing particles
    createMouseTrail(e.clientX, e.clientY);
});

function createMouseTrail(x, y) {
    if (Math.random() > 0.9) { // Only create particles occasionally
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${x}px;
            top: ${y}px;
            animation: particleFade 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}

// Add particle animation CSS
const particleStyles = document.createElement('style');
particleStyles.textContent = `
    @keyframes particleFade {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-20px);
        }
    }
`;
document.head.appendChild(particleStyles);

// Enhanced section reveal animations
const revealSections = () => {
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8;
        
        if (isVisible && !section.classList.contains('revealed')) {
            section.classList.add('revealed');
            section.style.animation = `slideInUp 0.8s ease-out ${index * 0.1}s both`;
            
            // Add special effects for different sections
            if (section.id === 'skills') {
                setTimeout(() => {
                    const skillBars = section.querySelectorAll('.skill-progress');
                    skillBars.forEach((bar, barIndex) => {
                        setTimeout(() => {
                            bar.style.animation = 'fillBar 1.5s ease-out forwards';
                        }, barIndex * 200);
                    });
                }, 500);
            }
            
            if (section.id === 'projects') {
                const cards = section.querySelectorAll('.project-card');
                cards.forEach((card, cardIndex) => {
                    setTimeout(() => {
                        card.style.animation = `zoomIn 0.6s ease-out ${cardIndex * 0.2}s both`;
                    }, 300);
                });
            }
        }
    });
};

// Enhanced scroll listeners
window.addEventListener('scroll', () => {
    revealSections();
    
    // Parallax effect for background elements
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    parallaxElements.forEach(element => {
        const rate = scrolled * -0.5;
        element.style.transform = `translateY(${rate}px)`;
    });
});

// Initialize all animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in class to all sections
    const allSections = document.querySelectorAll('section');
    allSections.forEach((section, index) => {
        setTimeout(() => {
            section.classList.add('fade-in');
        }, index * 100);
    });
    
    // Initialize reveal animations
    revealSections();
    
    // Add interactive background elements
    createInteractiveBackground();
});

function createInteractiveBackground() {
    const background = document.createElement('div');
    background.className = 'interactive-bg';
    background.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(background);
    
    // Create floating geometric shapes
    for (let i = 0; i < 5; i++) {
        const shape = document.createElement('div');
        const size = Math.random() * 60 + 20;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 20 + 10;
        
        shape.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(45deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
            border-radius: ${Math.random() > 0.5 ? '50%' : '20%'};
            left: ${left}%;
            top: 100%;
            animation: floatUp ${animationDuration}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        
        background.appendChild(shape);
    }
}

// Add floating shapes animation
const backgroundStyles = document.createElement('style');
backgroundStyles.textContent = `
    @keyframes floatUp {
        from {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes fillBar {
        from {
            width: 0;
        }
        to {
            width: var(--target-width);
        }
    }
`;
document.head.appendChild(backgroundStyles);

// Create morphing background shapes
function createMorphingShapes() {
    const shapesContainer = document.createElement('div');
    shapesContainer.className = 'morphing-shapes';
    
    for (let i = 0; i < 3; i++) {
        const shape = document.createElement('div');
        shape.className = 'morphing-shape';
        shapesContainer.appendChild(shape);
    }
    
    document.body.appendChild(shapesContainer);
}

// Create animated grid background
function createAnimatedGrid() {
    const grid = document.createElement('div');
    grid.className = 'animated-grid';
    document.body.appendChild(grid);
}

// Create floating programming icons
function createFloatingIcons() {
    const iconsContainer = document.createElement('div');
    iconsContainer.className = 'floating-icons';
    
    const icons = [
        'fas fa-code', 'fab fa-js-square', 'fab fa-react', 'fab fa-node-js',
        'fas fa-database', 'fab fa-html5', 'fab fa-css3-alt', 'fab fa-git-alt'
    ];
    
    icons.forEach(iconClass => {
        const icon = document.createElement('i');
        icon.className = `floating-icon ${iconClass}`;
        iconsContainer.appendChild(icon);
    });
    
    document.body.appendChild(iconsContainer);
}

// Create scroll progress bar
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${progress}%`;
    });
}

// Enhanced typing effect
function enhancedTypingEffect(element, texts, typeSpeed = 100, deleteSpeed = 50, delayBetween = 2000) {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            element.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            element.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let speed = isDeleting ? deleteSpeed : typeSpeed;
        
        if (!isDeleting && charIndex === currentText.length) {
            speed = delayBetween;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
        
        setTimeout(type, speed);
    }
    
    type();
}

// Add interactive hover effects
function addInteractiveEffects() {
    const interactiveElements = document.querySelectorAll('.skill-category, .detail-item, .contact-item');
    
    interactiveElements.forEach(element => {
        element.classList.add('interactive-element');
        
        element.addEventListener('mouseenter', (e) => {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = element.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(102, 126, 234, 0.3);
                transform: scale(0);
                animation: rippleEffect 0.6s linear;
                left: ${e.clientX - rect.left - size/2}px;
                top: ${e.clientY - rect.top - size/2}px;
                width: ${size}px;
                height: ${size}px;
                pointer-events: none;
            `;
            
            element.style.position = 'relative';
            element.style.overflow = 'hidden';
            element.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Add ripple effect animation
const rippleEffectStyles = document.createElement('style');
rippleEffectStyles.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleEffectStyles);

// Create particle explosion on button clicks
function createParticleExplosion(x, y) {
    const colors = ['#667eea', '#764ba2', '#ff6b6b', '#4ecdc4', '#45b7d1'];
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const angle = (i * 30) * Math.PI / 180;
        const velocity = Math.random() * 100 + 50;
        
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${x}px;
            top: ${y}px;
        `;
        
        document.body.appendChild(particle);
        
        // Animate particle
        const deltaX = Math.cos(angle) * velocity;
        const deltaY = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${deltaX}px, ${deltaY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => particle.remove();
    }
}

// Enhanced button interactions
document.addEventListener('click', (e) => {
    if (e.target.matches('button, .btn, .project-link')) {
        createParticleExplosion(e.clientX, e.clientY);
    }
});

// Add glitch effect to logo
function addGlitchEffect() {
    const logo = document.querySelector('.logo-text');
    if (logo) {
        logo.classList.add('glitch');
        logo.setAttribute('data-text', logo.textContent);
        
        // Trigger glitch effect occasionally
        setInterval(() => {
            if (Math.random() > 0.95) {
                logo.style.animation = 'none';
                setTimeout(() => {
                    logo.style.animation = '';
                }, 100);
            }
        }, 1000);
    }
}

// Parallax scrolling for multiple elements
function enhancedParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Different parallax speeds for different elements
        const parallaxElements = [
            { selector: '.morphing-shapes', speed: 0.1 },
            { selector: '.floating-icons', speed: 0.2 },
            { selector: '.hero::before', speed: 0.3 },
            { selector: '.profile-image-wrapper', speed: -0.1 }
        ];
        
        parallaxElements.forEach(({ selector, speed }) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                const yPos = scrolled * speed;
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    });
}

// Initialize all enhanced effects
document.addEventListener('DOMContentLoaded', () => {
    createMorphingShapes();
    createAnimatedGrid();
    createFloatingIcons();
    createScrollProgress();
    addInteractiveEffects();
    addGlitchEffect();
    enhancedParallaxEffect();
    
    // Enhanced typing effect for hero subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.classList.add('typing-effect');
        const texts = [
            'Computer Science Graduate',
            'Software Developer',
            'Problem Solver',
            'Tech Enthusiast'
        ];
        enhancedTypingEffect(heroSubtitle, texts);
    }
    
    // Add pulse effect to important elements
    const pulseElements = document.querySelectorAll('.btn-primary, .score-circle, .profile-image-wrapper');
    pulseElements.forEach(element => {
        element.classList.add('pulse-element');
    });
    
    // Add various animation classes to elements
    enhanceElementAnimations();
    createMatrixRain();
    addMagneticEffect();
});

// Create Matrix Rain Effect
function createMatrixRain() {
    const matrixContainer = document.createElement('div');
    matrixContainer.className = 'matrix-rain';
    
    const columns = Math.floor(window.innerWidth / 20);
    const characters = '01アカサタナハマヤラワガザダバパイキシチニヒミリギジヂビピウクスツヌフムユルグズヅブプエケセテネヘメレゲゼデベペオコソトノホモヨロゴゾドボポヲン';
    
    for (let i = 0; i < columns; i++) {
        const column = document.createElement('div');
        column.className = 'matrix-column';
        column.style.left = `${i * 20}px`;
        column.style.animationDelay = `${Math.random() * 5}s`;
        column.style.animationDuration = `${Math.random() * 10 + 5}s`;
        
        let columnText = '';
        for (let j = 0; j < 20; j++) {
            columnText += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        column.textContent = columnText;
        
        matrixContainer.appendChild(column);
    }
    
    document.body.appendChild(matrixContainer);
}

// Enhance Element Animations
function enhanceElementAnimations() {
    // Add gradient text effect to section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.add('gradient-text');
    });
    
    // Add floating animations to different elements
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach((category, index) => {
        const floatClass = ['float-slow', 'float-medium', 'float-fast'][index % 3];
        category.classList.add(floatClass);
    });
    
    // Add breathing animation to profile image
    const profileImage = document.querySelector('.profile-image-wrapper');
    if (profileImage) {
        profileImage.classList.add('breathing');
    }
    
    // Add holographic effect to important buttons
    const importantButtons = document.querySelectorAll('#start-quiz, #next-question, #restart-quiz');
    importantButtons.forEach(button => {
        button.classList.add('holographic');
    });
    
    // Add wobble effect to navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.add('wobble');
    });
    
    // Add color shift to tech tags
    const techTags = document.querySelectorAll('.tech-tag');
    techTags.forEach((tag, index) => {
        setTimeout(() => {
            tag.classList.add('color-shift');
        }, index * 200);
    });
}

// Add Magnetic Effect to Interactive Elements
function addMagneticEffect() {
    const magneticElements = document.querySelectorAll('.btn, .project-card, .skill-category');
    
    magneticElements.forEach(element => {
        element.classList.add('magnetic');
        
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const moveX = x * 0.1;
            const moveY = y * 0.1;
            
            element.style.setProperty('--mouse-x', `${moveX}px`);
            element.style.setProperty('--mouse-y', `${moveY}px`);
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.setProperty('--mouse-x', '0px');
            element.style.setProperty('--mouse-y', '0px');
        });
    });
}

// Add Dynamic Background Color Changes
function addDynamicBackgrounds() {
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        const scrollPercent = (window.pageYOffset / (document.body.scrollHeight - window.innerHeight)) * 100;
        
        // Change background gradient based on scroll position
        const hue = scrollPercent * 3.6; // 360 degrees over full scroll
        document.body.style.background = `linear-gradient(135deg, hsl(${hue}, 70%, 95%), hsl(${hue + 60}, 70%, 98%))`;
    });
}

// Initialize dynamic backgrounds
addDynamicBackgrounds();

// Add screen shake effect for dramatic moments
function screenShake(duration = 500, intensity = 5) {
    const originalTransform = document.body.style.transform;
    const startTime = Date.now();
    
    function shake() {
        const elapsed = Date.now() - startTime;
        if (elapsed < duration) {
            const x = (Math.random() - 0.5) * intensity;
            const y = (Math.random() - 0.5) * intensity;
            document.body.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(shake);
        } else {
            document.body.style.transform = originalTransform;
        }
    }
    
    shake();
}

// Trigger screen shake on quiz completion
document.addEventListener('quizCompleted', () => {
    screenShake(800, 3);
});

// Advanced Animation Controller
class AnimationController {
    constructor() {
        this.observers = [];
        this.init();
    }
    
    init() {
        this.createScrollIndicator();
        this.setupIntersectionObserver();
        this.addAdvancedTransitions();
        this.initWaveText();
        this.setupFloatingLabels();
        this.addLiquidButtons();
        this.createMorphingCards();
    }
    
    createScrollIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'scroll-indicator';
        indicator.innerHTML = '<i class="fas fa-chevron-down"></i>';
        document.body.appendChild(indicator);
        
        // Hide indicator when scrolled
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 100) {
                indicator.classList.add('hidden');
            } else {
                indicator.classList.remove('hidden');
            }
        });
        
        // Smooth scroll to next section on click
        indicator.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.triggerStaggeredAnimations(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe all animatable elements
        const animatableElements = document.querySelectorAll(
            '.slide-up, .slide-left, .slide-right, .fade-in-scale'
        );
        
        animatableElements.forEach(el => observer.observe(el));
        this.observers.push(observer);
    }
    
    triggerStaggeredAnimations(container) {
        const children = container.querySelectorAll('.stagger-item');
        children.forEach((child, index) => {
            setTimeout(() => {
                child.classList.add('visible');
            }, index * 100);
        });
    }
    
    addAdvancedTransitions() {
        // Add transition classes to elements
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            const animationType = ['slide-up', 'slide-left', 'slide-right', 'fade-in-scale'][index % 4];
            section.classList.add(animationType);
        });
        
        // Add stagger items
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            item.classList.add('stagger-item', `stagger-delay-${(index % 6) + 1}`);
        });
        
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            card.classList.add('stagger-item', `stagger-delay-${(index % 6) + 1}`);
        });
    }
    
    initWaveText() {
        const titles = document.querySelectorAll('.hero-title');
        titles.forEach(title => {
            const text = title.textContent;
            title.innerHTML = '';
            title.classList.add('wave-text');
            
            [...text].forEach(char => {
                const span = document.createElement('span');
                span.className = 'char';
                span.textContent = char === ' ' ? '\u00A0' : char;
                title.appendChild(span);
            });
        });
    }
    
    setupFloatingLabels() {
        const formGroups = document.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            group.classList.add('floating-label');
            const input = group.querySelector('input, textarea');
            const label = group.querySelector('label');
            
            if (input && label) {
                input.setAttribute('placeholder', ' ');
            }
        });
    }
    
    addLiquidButtons() {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => {
            btn.classList.add('liquid-btn');
        });
    }
    
    createMorphingCards() {
        const cards = document.querySelectorAll('.project-card, .skill-category');
        cards.forEach(card => {
            card.classList.add('morph-card', 'rotating-border');
        });
    }
}

// Text Animation Effects
class TextAnimator {
    static typewriterEffect(element, text, speed = 100) {
        element.innerHTML = '';
        let i = 0;
        
        const cursor = document.createElement('span');
        cursor.className = 'typewriter-cursor';
        element.appendChild(cursor);
        
        const timer = setInterval(() => {
            if (i < text.length) {
                element.insertBefore(document.createTextNode(text.charAt(i)), cursor);
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }
    
    static shimmerEffect(element) {
        element.classList.add('shimmer-text');
    }
    
    static revealText(element) {
        element.classList.add('text-reveal');
    }
}

// Particle System Enhancement
class AdvancedParticles {
    constructor() {
        this.particles = [];
        this.canvas = this.createCanvas();
        this.ctx = this.canvas.getContext('2d');
        this.init();
    }
    
    createCanvas() {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        `;
        document.body.appendChild(canvas);
        return canvas;
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticle(x, y, type = 'explosion') {
        const colors = ['#667eea', '#764ba2', '#ff6b6b', '#4ecdc4', '#45b7d1'];
        
        for (let i = 0; i < 8; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 1,
                decay: 0.02,
                size: Math.random() * 4 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                type: type
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= particle.decay;
            
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
            
            return particle.life > 0;
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Loading Animation System
class LoadingAnimations {
    static createGradientSpinner(container) {
        const spinner = document.createElement('div');
        spinner.className = 'gradient-spinner';
        container.appendChild(spinner);
        return spinner;
    }
    
    static createDotsLoader(container) {
        const loader = document.createElement('div');
        loader.className = 'dots-loader';
        
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot';
            loader.appendChild(dot);
        }
        
        container.appendChild(loader);
        return loader;
    }
    
    static createSlidingProgress(container) {
        const progress = document.createElement('div');
        progress.className = 'sliding-progress';
        container.appendChild(progress);
        return progress;
    }
}

// Enhanced Hover Effects
class HoverEffects {
    static addElasticHover(elements) {
        elements.forEach(element => {
            element.classList.add('elastic-hover');
        });
    }
    
    static addBouncingIcons(elements) {
        elements.forEach(element => {
            element.classList.add('bouncing-icon');
        });
    }
    
    static addMagneticField(element, strength = 0.3) {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) * strength;
            const deltaY = (e.clientY - centerY) * strength;
            
            element.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0, 0) scale(1)';
        });
    }
}

// Initialize all advanced animations
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animation controller
    const animationController = new AnimationController();
    
    // Initialize particle system
    const particles = new AdvancedParticles();
    
    // Add enhanced hover effects
    const hoverElements = document.querySelectorAll('.btn, .nav-link, .skill-category');
    HoverEffects.addElasticHover(hoverElements);
    
    const icons = document.querySelectorAll('.contact-item i, .social-link i');
    HoverEffects.addBouncingIcons(icons);
    
    // Add magnetic fields to important elements
    const magneticElements = document.querySelectorAll('.profile-image-wrapper, .btn-primary');
    magneticElements.forEach(el => HoverEffects.addMagneticField(el, 0.2));
    
    // Add text effects
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        TextAnimator.shimmerEffect(heroSubtitle);
    }
    
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach((title, index) => {
        setTimeout(() => {
            TextAnimator.revealText(title);
        }, index * 500);
    });
    
    // Enhanced button click effects
    document.addEventListener('click', (e) => {
        if (e.target.matches('button, .btn, .project-link')) {
            particles.createParticle(e.clientX, e.clientY, 'explosion');
        }
    });
    
    // Add loading animations to quiz
    const quizContainer = document.querySelector('.quiz-container');
    if (quizContainer) {
        LoadingAnimations.createSlidingProgress(quizContainer);
    }
});
