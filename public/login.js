const form = document.getElementById("loginForm")
const error = document.getElementById("error")
const success = document.getElementById("success")

form.addEventListener("submit", async (e) => {
    e.preventDefault()

    error.textContent = ""
    success.textContent = ""

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    const res = await fetch("/users/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })

    const data = await res.text()

    if (!res.ok) {
        error.textContent = data
    } else {
        success.textContent = data
    }
})