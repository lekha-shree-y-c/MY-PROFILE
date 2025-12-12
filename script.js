document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Form Validation (Core Feature) ---
    const contactForm = document.getElementById('contactForm');
    const successDiv = document.getElementById('success');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); 

        let isValid = true;
        const requiredFields = contactForm.querySelectorAll('[required]');

        // Clear previous feedback
        requiredFields.forEach(field => {
            field.classList.remove('is-invalid');
            field.nextElementSibling.textContent = '';
        });
        successDiv.innerHTML = '';

        // Simple Validation Loop
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                field.nextElementSibling.textContent = field.dataset.validationRequiredMessage;
                isValid = false;
            } else if (field.type === 'email' && !validateEmail(field.value.trim())) {
                field.classList.add('is-invalid');
                field.nextElementSibling.textContent = 'Please enter a valid email address.';
                isValid = false;
            }
        });

        if (isValid) {
            // Placeholder success message
            successDiv.innerHTML = '<div class="alert alert-success">Message sent successfully! Thank you for contacting me.</div>';
            contactForm.reset(); 
        }
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }


    // --- 2. Theme Toggle (Core Feature) ---
    const themeToggleBtn = document.getElementById('themeToggle');
    const body = document.body;

    // Load saved theme from localStorage or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-bs-theme', savedTheme);
    updateToggleIcon(savedTheme);

    themeToggleBtn.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        body.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateToggleIcon(newTheme);
    });

    function updateToggleIcon(theme) {
        const icon = themeToggleBtn.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }


    // --- 3. Scroll Animations (Optional Improvement) ---
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 
    });

    const elementsToAnimate = document.querySelectorAll('.animate-slide-up, .animate-fade-in');
    
    elementsToAnimate.forEach(el => {
        if (!el.closest('#home')) {
            observer.observe(el);
        }
    });


    // --- 4. Smooth Scrolling for Navigation (Core Feature) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href').length > 1) {
                 e.preventDefault();
                 const targetId = this.getAttribute('href');
                 document.querySelector(targetId).scrollIntoView({
                     behavior: 'smooth'
                 });
            }
        });
    });

});