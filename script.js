let number = 0
let number2 = 0
let correctLogin = "abc"
let correctPassword = "qwerty"
//it adds a value to an existing one
function addValue() {
    let userInput = document.getElementById("userNumber").value
    let output = document.getElementById("output")
    number = number + parseInt(userInput)
    output.innerHTML = number 
}

function removeValue() {
    let userInput = document.getElementById("userNumber").value
    let output = document.getElementById("output")
    number = number - parseInt(userInput)
    output.innerHTML = number 
}

function resetValue() {
    document.getElementById("userNumber").value = 0
    number = 0
    output.innerHTML = number 
}

function checkNumber() {
    let result = ""
    if(number >= 20) {
        result = "YES"
    }
    else {
        result = "NO"
    }
    document.getElementById("result").innerHTML = result
}

function increment() {
    //number2 = number2 + 1
    number2++
    document.getElementById("numberOutput").innerHTML = number2
}

function decrement() {
    number2--
    document.getElementById("numberOutput").innerHTML = number2
}

function authenticate() {
    let userLogin = document.getElementById("login").value
    let userPassword = document.getElementById("password").value

    if((userLogin == correctLogin) && (correctPassword == userPassword)) {
        document.getElementById("loginResult").innerHTML = "Logged in"
    }
}