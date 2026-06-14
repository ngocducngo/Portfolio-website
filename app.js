document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. INTERACTIVE MOUSE GLOW EFFECT
       ========================================================================== */
    const cursorGlow = document.getElementById('cursor-glow');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth lerp for glow position
    function animateGlow() {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;
        
        cursorGlow.style.left = `${currentX}px`;
        cursorGlow.style.top = `${currentY}px`;
        
        requestAnimationFrame(animateGlow);
    }
    animateGlow();

    /* ==========================================================================
       2. LIGHT/DARK THEME TOGGLE
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check saved preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
        htmlElement.setAttribute('data-theme', 'light');
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        let newTheme = 'dark';
        
        if (currentTheme === 'dark') {
            newTheme = 'light';
        }
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* ==========================================================================
       3. NAVIGATION EFFECT & MOBILE DRAWER
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileDrawerClose = document.getElementById('mobile-drawer-close');
    const mobileDrawerLinks = document.querySelectorAll('.mobile-drawer-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile drawer open
    mobileNavToggle.addEventListener('click', () => {
        mobileDrawer.classList.add('open');
    });

    // Mobile drawer close
    const closeDrawer = () => {
        mobileDrawer.classList.remove('open');
    };
    mobileDrawerClose.addEventListener('click', closeDrawer);

    // Close drawer when link clicked
    mobileDrawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - navbar.clientHeight - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       4. TYPING ANIMATION
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const roles = ['Full-stack Developer', 'UI/UX Designer', 'AI Enthusiast', 'Tech Blogger'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 150;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 75; // delete speed is faster
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at end of word
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; // brief pause before next word
        }

        setTimeout(typeEffect, typeSpeed);
    }
    
    // Start typing animation
    typeEffect();

    /* ==========================================================================
       5. SKILLS PROGRESS ANIMATION (Intersection Observer)
       ========================================================================== */
    const aboutSection = document.getElementById('about');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const width = bar.parentElement.previousElementSibling.querySelector('.skill-percentage').textContent;
                    bar.style.width = width;
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });

    if (aboutSection) {
        skillObserver.observe(aboutSection);
    }

    /* ==========================================================================
       6. PROJECTS SHOWCASE FILTRATION
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Toggle active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Hide with transition, then show
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // match transition speed
                }
            });
        });
    });

    /* ==========================================================================
       7. CONTACT FORM VALIDATION & TOAST ALERT
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');
    const toastTitle = document.getElementById('toast-title');
    const toastDesc = document.getElementById('toast-desc');

    function showToast(type, title, message) {
        toast.className = `toast show ${type}`;
        toastTitle.textContent = title;
        toastDesc.textContent = message;

        // Auto hide after 4 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    // Input validators
    const setError = (element, message) => {
        const inputControl = element.parentElement;
        const errorDisplay = inputControl.querySelector('.error-msg');

        if (errorDisplay) {
            errorDisplay.innerText = message;
        }
        inputControl.classList.add('error');
    };

    const setSuccess = element => {
        const inputControl = element.parentElement;
        const errorDisplay = inputControl.querySelector('.error-msg');

        if (errorDisplay) {
            errorDisplay.innerText = '';
        }
        inputControl.classList.remove('error');
    };

    const isValidEmail = email => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    const validateInputs = () => {
        const nameVal = document.getElementById('name');
        const emailVal = document.getElementById('email');
        const subjectVal = document.getElementById('subject');
        const messageVal = document.getElementById('message');
        let isValid = true;

        if (nameVal.value.trim() === '') {
            setError(nameVal, 'Vui lòng nhập họ tên');
            isValid = false;
        } else {
            setSuccess(nameVal);
        }

        if (emailVal.value.trim() === '') {
            setError(emailVal, 'Vui lòng nhập địa chỉ email');
            isValid = false;
        } else if (!isValidEmail(emailVal.value.trim())) {
            setError(emailVal, 'Định dạng email không hợp lệ');
            isValid = false;
        } else {
            setSuccess(emailVal);
        }

        if (subjectVal.value.trim() === '') {
            setError(subjectVal, 'Vui lòng nhập tiêu đề');
            isValid = false;
        } else {
            setSuccess(subjectVal);
        }

        if (messageVal.value.trim() === '') {
            setError(messageVal, 'Nội dung tin nhắn không được bỏ trống');
            isValid = false;
        } else {
            setSuccess(messageVal);
        }

        return isValid;
    };

    // Listen to real-time input to clear errors
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                setSuccess(input);
            }
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateInputs()) {
            // Success placeholder flow
            showToast(
                'success', 
                'Gửi thành công! 🎉', 
                `Cảm ơn ${document.getElementById('name').value}. Đức sẽ phản hồi bạn sớm nhất!`
            );
            contactForm.reset();
        } else {
            showToast(
                'error', 
                'Có lỗi xảy ra ⚠️', 
                'Vui lòng điền đầy đủ và chính xác các thông tin cần thiết.'
            );
        }
    });
});
