const display = document.getElementById("display")
const historyList = document.getElementById("history-list")
let current = ""

document.querySelectorAll(".num").forEach(btn => {
    btn.addEventListener("click", () => {
        current += btn.textContent
        display.textContent = current
    })
})

document.querySelectorAll(".op").forEach(btn => {
    btn.addEventListener("click", () => {
        if (current && !/[+\-*/]$/.test(current)) {
            current += btn.textContent
            display.textContent = current
        }
    })
})

document.querySelector(".equal").addEventListener("click", () => {
    if (current && !/[+\-*/]$/.test(current)) {
        const result = eval(current)
        addHistory(`${current} = ${result}`)
        current = String(result)
        display.textContent = current
    }
})

document.querySelector(".delete").addEventListener("click", () => {
    current = current.slice(0, -1)
    display.textContent = current
})


function addHistory(text) {
    const li = document.createElement("li")
    li.textContent = text
    li.onclick = () => {
        current = text.split("=")[1].trim()
        display.textContent = current
    }
    historyList.appendChild(li)
}
