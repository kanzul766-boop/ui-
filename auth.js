document.addEventListener('DOMContentLoaded', () => {
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');
    const submitBtn = document.getElementById('submitBtn');
    const heading = document.querySelector('.auth-content h1');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('passwordInput');
  
    tabLogin.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabRegister.classList.remove('active');
      submitBtn.textContent = 'Login';
      heading.textContent = 'Welcome Back';
    });
  
    tabRegister.addEventListener('click', () => {
      tabRegister.classList.add('active');
      tabLogin.classList.remove('active');
      submitBtn.textContent = 'Register';
      heading.textContent = 'Create an account';
    });
  
    togglePassword.addEventListener('click', () => {
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      
      const icon = togglePassword.querySelector('i');
      if (isPassword) {
        icon.classList.replace('fa-eye-slash', 'fa-eye');
      } else {
        icon.classList.replace('fa-eye', 'fa-eye-slash');
      }
    });
  });
  