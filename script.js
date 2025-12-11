const lengthInput = document.getElementById('length');
const generateBtn = document.getElementById('generate');
const passwordSpan = document.getElementById('password');

generateBtn.addEventListener('click', () => {
  const length = parseInt(lengthInput.value);
  if (!length || length <= 0) {
    passwordSpan.textContent = "Enter a valid length!";
    return;
  }

  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+{}[]";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  passwordSpan.textContent = password;
});
