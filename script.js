const  container = document.querySelector('.container');
const  registerBtn = document.querySelector('.register-btn');
const  loginbtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});


loginbtn.addEventListener('click', () => {
    container.classList.remove('active');
});