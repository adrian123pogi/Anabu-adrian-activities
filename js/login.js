function login(){
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if((username == "adrian" && password == "12345")) {
        error.innerHTML = "Login successful";
        error.style.color = 'green';
        error.style.backgroundColor = 'black';
        error.style.visibility = 'visibility';
    }
    else {
        error.innerHTML = "Invalid username or password"
        error.stytle.color = 'red';
        error.style.backgroundColor = 'black';
        error.style.visibility = 'visibility';
    }
    }