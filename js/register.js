function Register(){
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const fullName = document.getElementById('fullName').value;

    const error =  document.getElementById('error');

    if((username === "adrian" || password === "12345"|| confirmPassword === "12345" || fullName === "adrian anabu")) {
        error.innerHTML = "Login successful";
        error.style.color = 'green';
        error.style.backgroundColor = 'black';
        error.style.visibility = 'visibility';
    }

    else {
        error.innerHTML = "Invalid username or password"
        error.stytle.color = 'red';
        error.style.visibility = 'visibility';
    }
}
