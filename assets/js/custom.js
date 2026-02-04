$(function () {

    // Header Scroll
    $(window).scroll(function () {
        if ($(window).scrollTop() >= 60) {
            $("header").addClass("fixed-header");
        } else {
            $("header").removeClass("fixed-header");
        }
    });


    // Featured Owl Carousel
    $('.featured-projects-slider .owl-carousel').owlCarousel({
        center: true,
        loop: true,
        margin: 30,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: false,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 3
            },
            1200: {
                items: 4
            }
        }
    })


    // Count
    $('.count').each(function () {
		$(this).prop('Counter', 0).animate({
			Counter: $(this).text()
		}, {
			duration: 1000,
			easing: 'swing',
			step: function (now) {
				$(this).text(Math.ceil(now));
			}
		});
	});


    // ScrollToTop
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    const btn = document.getElementById("scrollToTopBtn");
    if (btn) {
        btn.addEventListener("click", scrollToTop);
    }

    window.onscroll = function () {
        const btn = document.getElementById("scrollToTopBtn");
        if (btn) {
            if (document.documentElement.scrollTop > 100 || document.body.scrollTop > 100) {
                btn.style.display = "flex";
            } else {
                btn.style.display = "none";
            }
        }
    };


    // Aos
	AOS.init({
		once: true,
	});


    // ==========================================
    // Contact Form Validation & Submission
    // ==========================================

    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    const submitBtn = document.getElementById('submitBtn');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    const defaultBtnText = 'Submit message';

    // Validation patterns
    const namePattern = /^[a-zA-Z\s\-']+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Button message function
    function setButtonText(message, duration = 0) {
        if (!btnText) return;
        btnText.textContent = message;
        
        if (duration > 0) {
            setTimeout(() => {
                btnText.textContent = defaultBtnText;
            }, duration);
        }
    }

    function resetButton() {
        if (submitBtn) {
            submitBtn.disabled = false;
        }
        setButtonText(defaultBtnText);
    }

    // Validation functions
    function validateName() {
        if (!nameInput) return true;
        
        const value = nameInput.value.trim();
        let errorMsg = '';

        if (!value) {
            errorMsg = 'Name is required.';
        } else if (value.length < 2) {
            errorMsg = 'Name must be at least 2 characters.';
        } else if (!namePattern.test(value)) {
            errorMsg = 'Name can only contain letters, spaces, hyphens, and apostrophes.';
        }

        if (errorMsg) {
            nameInput.classList.add('is-invalid');
            nameInput.classList.remove('is-valid');
            if (nameError) nameError.textContent = errorMsg;
            return false;
        } else {
            nameInput.classList.remove('is-invalid');
            nameInput.classList.add('is-valid');
            if (nameError) nameError.textContent = '';
            return true;
        }
    }

    function validateEmail() {
        if (!emailInput) return true;
        
        const value = emailInput.value.trim().toLowerCase();
        let errorMsg = '';

        if (!value) {
            errorMsg = 'Email is required.';
        } else if (!emailPattern.test(value)) {
            errorMsg = 'Please enter a valid email address.';
        }

        if (errorMsg) {
            emailInput.classList.add('is-invalid');
            emailInput.classList.remove('is-valid');
            if (emailError) emailError.textContent = errorMsg;
            return false;
        } else {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
            if (emailError) emailError.textContent = '';
            return true;
        }
    }

    function validateMessage() {
        if (!messageInput) return true;
        
        const value = messageInput.value.trim();
        let errorMsg = '';

        if (!value) {
            errorMsg = 'Message is required.';
        } else if (value.length < 10) {
            errorMsg = 'Message must be at least 10 characters.';
        }

        if (errorMsg) {
            messageInput.classList.add('is-invalid');
            messageInput.classList.remove('is-valid');
            if (messageError) messageError.textContent = errorMsg;
            return false;
        } else {
            messageInput.classList.remove('is-invalid');
            messageInput.classList.add('is-valid');
            if (messageError) messageError.textContent = '';
            return true;
        }
    }

    function validateForm() {
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        return isNameValid && isEmailValid && isMessageValid;
    }

    // Blur event listeners for validation
    if (nameInput) {
        nameInput.addEventListener('blur', validateName);
        nameInput.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateName();
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('blur', validateEmail);
        emailInput.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateEmail();
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener('blur', validateMessage);
        messageInput.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateMessage();
            }
        });
    }

    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Validate all fields
            if (!validateForm()) {
                setButtonText('Please fix the highlighted fields');
                
                // Focus on first invalid field
                const firstInvalid = contactForm.querySelector('.is-invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
                
                // Reset button text after 3 seconds
                setTimeout(() => {
                    setButtonText(defaultBtnText);
                }, 3000);
                return;
            }

            // Show loading state
            if (submitBtn) {
                submitBtn.disabled = true;
            }
            setButtonText('Sending...');

            try {
                // Prepare form data
                const formData = new FormData();
                formData.append('access_key', 'bc902b14-1946-4cdc-ba34-b17ac97a4d89');
                formData.append('subject', 'New Contact Form Submission - Ster Website');
                formData.append('from_name', 'Ster Website Contact Form');
                formData.append('name', nameInput.value.trim());
                formData.append('email', emailInput.value.trim().toLowerCase());
                formData.append('message', messageInput.value.trim());
                formData.append('source', 'Website contact form');

                // Send to Web3Forms API (forwards to info@ster.co.ke)
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    setButtonText('Message successfully sent');
                    
                    // Reset form after 4 seconds
                    setTimeout(() => {
                        // Reset form
                        contactForm.reset();
                        
                        // Remove validation classes
                        [nameInput, emailInput, messageInput].forEach(input => {
                            if (input) {
                                input.classList.remove('is-valid', 'is-invalid');
                            }
                        });
                        
                        // Clear error messages
                        [nameError, emailError, messageError].forEach(error => {
                            if (error) error.textContent = '';
                        });
                        
                        // Reset button
                        resetButton();
                    }, 4000);
                } else {
                    throw new Error(result.message || 'Failed to send message');
                }
            } catch (error) {
                console.error('Form submission error:', error);
                setButtonText('Failed to send. Try again.');
                
                // Re-enable button after 3 seconds
                setTimeout(() => {
                    resetButton();
                }, 3000);
            }
        });
    }

});

