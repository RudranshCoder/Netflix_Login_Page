document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const email = emailInput.value;
        const password = passwordInput.value;

        // Basic validation
        if (email.length < 5) {
            showError(emailInput, 'Please enter a valid email or phone number.');
            isValid = false;
        } else {
            removeError(emailInput);
        }

        if (password.length < 4 || password.length > 60) {
            showError(passwordInput, 'Your password must contain between 4 and 60 characters.');
            isValid = false;
        } else {
            removeError(passwordInput);
        }

        if (isValid) {
            console.log('Form submitted successfully');
            // Here you would typically send the data to a server
            alert('Sign in attempted with: ' + email);
        }
    });

    function showError(input, message) {
        const container = input.parentElement;
        let error = container.querySelector('.error-message');
        
        if (!error) {
            error = document.createElement('div');
            error.className = 'error-message';
            container.appendChild(error);
        }
        
        error.textContent = message;
        input.style.borderBottom = '2px solid #e87c03';
        error.style.color = '#e87c03';
        error.style.fontSize = '13px';
        error.style.marginTop = '6px';
    }

    function removeError(input) {
        const container = input.parentElement;
        const error = container.querySelector('.error-message');
        if (error) {
            error.remove();
        }
        input.style.borderBottom = 'none';
    }

    // Input animation helpers (handled mostly by CSS, but good to have for state)
    const inputs = [emailInput, passwordInput];
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value !== "") {
                input.classList.add('has-value');
            } else {
                input.classList.remove('has-value');
            }
        });
    });
});
