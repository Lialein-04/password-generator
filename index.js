const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let password1El = document.getElementById("first-password")
let password2El = document.getElementById("second-password")
let messageEl = document.getElementById("message")

function generatePassword() {
    let passwordOne = ""
    let passwordTwo = ""
    for (let i=0; i<15; i++) {
        index = Math.floor( Math.random() * characters.length )
        passwordOne += characters[index]
    }

    for (let i=0; i<15; i++) {
        index = Math.floor( Math.random() * characters.length )
        passwordTwo += characters[index]
    }
    
    password1El.textContent = passwordOne
    password2El.textContent = passwordTwo
}

function copyFirstPassword() {
    navigator.clipboard.writeText(password1El.textContent)
    messageEl.textContent = "copied!"
    setTimeout(() => {
    messageEl.textContent = ""
    }, 1000);
}

function copySecondPassword() {
    navigator.clipboard.writeText(password2El.textContent)
    messageEl.textContent = "copied!"
    setTimeout(() => {
        messageEl.textContent = ""
    }, 1000);
}

