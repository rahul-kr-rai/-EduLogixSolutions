lucide.createIcons();

// Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
    }, 500); // Smooth fade out after load
});

// Cookie Consent Logic
const cookieBanner = document.getElementById('cookie-banner');
const acceptBtn = document.getElementById('cookie-accept');
const declineBtn = document.getElementById('cookie-decline');

// Check local storage
if (!localStorage.getItem('cookieConsent')) {
    setTimeout(() => {
        cookieBanner.classList.remove('translate-y-full');
    }, 2000); // Show after 2 seconds
}

acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    cookieBanner.classList.add('translate-y-full');
});

declineBtn.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'declined');
    cookieBanner.classList.add('translate-y-full');
});

// Mobile Menu Logic with Transition
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileServicesBtn = document.getElementById('mobile-services-btn');
const mobileServicesMenu = document.getElementById('mobile-services-menu');
let isMenuOpen = false;

menuBtn.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
        mobileMenu.classList.remove('mobile-menu-closed', 'hidden');
        mobileMenu.classList.add('mobile-menu-open');
    } else {
        mobileMenu.classList.remove('mobile-menu-open');
        mobileMenu.classList.add('mobile-menu-closed');
        setTimeout(() => {
            if (!isMenuOpen) mobileMenu.classList.add('hidden');
        }, 300); // Wait for transition
    }
});

// Toggle Mobile Services Dropdown
mobileServicesBtn.addEventListener('click', () => {
    mobileServicesMenu.classList.toggle('hidden');
    const icon = mobileServicesBtn.querySelector('i');
    if (mobileServicesMenu.classList.contains('hidden')) {
        icon.style.transform = 'rotate(0deg)';
    } else {
        icon.style.transform = 'rotate(180deg)';
    }
});

// Close mobile menu on link click
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        isMenuOpen = false;
        mobileMenu.classList.remove('mobile-menu-open');
        mobileMenu.classList.add('mobile-menu-closed');
        setTimeout(() => {
                mobileMenu.classList.add('hidden');
        }, 300);
    });
});

// Form Logic
const form = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const submitBtn = form.querySelector('button');
const originalBtnContent = submitBtn.innerHTML;

form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.innerText = 'Sending...';
    submitBtn.classList.add('opacity-70', 'cursor-not-allowed');
    
    setTimeout(() => {
        form.reset();
        successMessage.classList.remove('hidden');
        submitBtn.innerText = 'Message Sent';
        setTimeout(() => {
            submitBtn.innerHTML = originalBtnContent;
            submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
            successMessage.classList.add('hidden');
            lucide.createIcons(); // Re-init icons if needed
        }, 3000);
    }, 1500);
});

// Navbar Scroll Logic & Back to Top
const navbar = document.getElementById('navbar');
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        navbar.classList.add('shadow-lg', 'shadow-blue-900/10', 'bg-[#020617]/95');
        navbar.classList.remove('bg-[#020617]/80');
    } else {
        navbar.classList.remove('shadow-lg', 'shadow-blue-900/10', 'bg-[#020617]/95');
        navbar.classList.add('bg-[#020617]/80');
    }

    if (window.scrollY > 500) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.add('opacity-100', 'translate-y-0');
    } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// potfolio filtering logic
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        filterButtons.forEach(btn => btn.classList.remove('bg-blue-600', 'text-white'));
        button.classList.add('bg-blue-600', 'text-white');
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.classList.contains(filter)) {
                item.classList.remove('hidden');
                item.classList.add('fade-in');
            } else {
                item.classList.add('hidden');
                item.classList.remove('fade-in');
            }
        });
    });
}); 