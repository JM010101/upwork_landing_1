// Form handling for Coming Soon page
document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signupForm');
    const successMessage = document.getElementById('successMessage');
    
    if (signupForm) {
        signupForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const emailInput = document.getElementById('email');
            const submitBtn = signupForm.querySelector('.submit-btn');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoader = submitBtn.querySelector('.btn-loader');
            const email = emailInput.value.trim();
            
            // Validate email
            if (!email || !isValidEmail(email)) {
                showError(emailInput, 'Please enter a valid email address');
                return;
            }
            
            // Show loading state
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoader.style.display = 'flex';
            
            try {
                // Simulate API call - Replace with actual API endpoint
                await submitEmail(email);
                
                // Show success message
                signupForm.style.display = 'none';
                successMessage.style.display = 'flex';
                
                // Reset form
                emailInput.value = '';
            } catch (error) {
                // Show error
                showError(emailInput, 'Something went wrong. Please try again.');
                submitBtn.disabled = false;
                btnText.style.display = 'inline';
                btnLoader.style.display = 'none';
            }
        });
        
        // Clear error on input
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.addEventListener('input', function() {
                clearError(this);
            });
        }
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Submit email to backend
async function submitEmail(email) {
    // Replace this with your actual API endpoint
    // Example:
    // const response = await fetch('https://api.tasqgrid.com/newsletter/subscribe', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({ email: email })
    // });
    // 
    // if (!response.ok) {
    //     throw new Error('Failed to submit email');
    // }
    
    // Simulate API call delay
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Email submitted:', email);
            // In production, you would handle the actual API response here
            resolve();
        }, 1000);
    });
}

// Show error message
function showError(input, message) {
    clearError(input);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #EF4444;
        font-size: 14px;
        margin-top: 8px;
        display: block;
    `;
    
    input.style.borderColor = '#EF4444';
    input.parentElement.appendChild(errorDiv);
}

// Clear error message
function clearError(input) {
    input.style.borderColor = '';
    const errorMessage = input.parentElement.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

