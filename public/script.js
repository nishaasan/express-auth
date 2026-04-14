const form = document.getElementById("userForm")
const error = document.getElementById("error")
const success = document.getElementById("success")

form.addEventListener("submit", async (e) => {
    e.preventDefault() // 🚫 stop page reload

    error.textContent = ""
    success.textContent = ""

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    try {
        const res = await fetch("http://localhost:3000/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        })

        const data = await res.text()

        if (!res.ok) {
            error.textContent = data
        } else {
            success.textContent = data

            const users = JSON.parse(localStorage.getItem("users")) || []

            users.push({ name, email })

            localStorage.setItem("users", JSON.stringify(users))

            form.reset()
        }

    } catch (err) {
        error.textContent = "Something went wrong"
    }
})