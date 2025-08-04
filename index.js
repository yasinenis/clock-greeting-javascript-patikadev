let name = prompt("Please enter your name 😃")

let greetDOM = document.querySelector("#greeting")
greetDOM.innerHTML = `<span class="theme"> Merhaba,</span><span class="theme bold">${name}</span><span class="theme">! Hoş Geldin! </span>`

const dayArray = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday","Friday","Saturday"]

function clockUpdate() {
    
    const time_now = new Date()
    const hours = String(time_now.getHours()).padStart(2, '0')
    const minutes = String(time_now.getMinutes()).padStart(2, '0')
    const seconds = String(time_now.getSeconds()).padStart(2, '0')
    const days = dayArray[time_now.getDay()]

    let clockDOM = document.querySelector("#clock")
    clockDOM.innerHTML = `<span class="theme">${hours}:${minutes}:${seconds}  ${days}</span>`
}

document.addEventListener("DOMContentLoaded", () => {
    clockUpdate();
    setInterval(clockUpdate,1000);
})

