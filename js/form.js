// Form Validation JavaScript
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('registration-form');
  
  if (!form) return;
  
  // Password toggle
  const passwordToggles = document.querySelectorAll('.password-toggle');
  
  passwordToggles.forEach(toggle => {
    toggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      const targetId = this.getAttribute('aria-controls');
      const targetInput = document.getElementById(targetId);
      
      if (targetInput) {
        if (isExpanded) {
          targetInput.type = 'password';
          this.setAttribute('aria-expanded', 'false');
        } else {
          targetInput.type = 'text';
          this.setAttribute('aria-expanded', 'true');
        }
      }
    });
  });
  
  // Form validation
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate name
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('name-error');
    if (!nameInput.value.trim()) {
      nameError.textContent = 'Имя обязательно для заполнения';
      isValid = false;
    } else {
      nameError.textContent = '';
    }
    
    // Validate email
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      emailError.textContent = 'Email обязателен для заполнения';
      isValid = false;
    } else if (!emailRegex.test(emailInput.value)) {
      emailError.textContent = 'Введите корректный email адрес';
      isValid = false;
    } else {
      emailError.textContent = '';
    }
    
    // Validate password
    const passwordInput = document.getElementById('password');
    const passwordError = document.getElementById('password-error');
    if (!passwordInput.value) {
      passwordError.textContent = 'Пароль обязателен для заполнения';
      isValid = false;
    } else if (passwordInput.value.length < 8) {
      passwordError.textContent = 'Пароль должен содержать минимум 8 символов';
      isValid = false;
    } else {
      passwordError.textContent = '';
    }
    
    // Validate confirm password
    const confirmPasswordInput = document.getElementById('confirm-password');
    const confirmPasswordError = document.getElementById('confirm-password-error');
    if (!confirmPasswordInput.value) {
      confirmPasswordError.textContent = 'Подтверждение пароля обязательно';
      isValid = false;
    } else if (confirmPasswordInput.value !== passwordInput.value) {
      confirmPasswordError.textContent = 'Пароли не совпадают';
      isValid = false;
    } else {
      confirmPasswordError.textContent = '';
    }
    
    // Validate terms
    const termsCheckbox = document.getElementById('terms');
    const termsError = document.getElementById('terms-error');
    if (!termsCheckbox.checked) {
      termsError.textContent = 'Необходимо принять условия использования';
      isValid = false;
    } else {
      termsError.textContent = '';
    }
    
    if (isValid) {
      // Show success message
      const successMessage = document.createElement('div');
      successMessage.className = 'form-success';
      successMessage.textContent = 'Регистрация успешно завершена!';
      successMessage.style.cssText = `
        background: #d4edda;
        color: #155724;
        padding: 1rem;
        border-radius: 4px;
        margin: 1rem 0;
        text-align: center;
      `;
      
      form.insertBefore(successMessage, form.firstChild);
      
      // Reset form
      setTimeout(() => {
        form.reset();
        successMessage.remove();
      }, 3000);
    }
  });
  
  // Real-time validation
  const inputs = form.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.addEventListener('input', function() {
      const errorElement = document.getElementById(this.id + '-error');
      if (errorElement) {
        errorElement.textContent = '';
      }
    });
  });
});