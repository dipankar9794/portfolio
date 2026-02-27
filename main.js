import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Toggle (Basic logic)
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle) {
    navToggle.addEventListener('click', () => {
        // For a real app, this would toggle a class
        alert('Mobile menu clicked! (To be implemented with CSS)');
    });
}

// Typing Animation
const typingText = document.getElementById('typing-text');
if (typingText) {
    const text = "Dipankar Yadav — Data Science & ML";
    let i = 0;
    function type() {
        if (i < text.length) {
            typingText.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
}

// Scroll Reveals
const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach((el) => {
    gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
            }
        }
    );
});

// Parallax Hero
const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
    window.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const x = (clientX - window.innerWidth / 2) / 50;
        const y = (clientY - window.innerHeight / 2) / 50;
        heroVisual.style.transform = `translate(${x}px, ${y}px)`;
    });
}
