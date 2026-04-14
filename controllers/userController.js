let users = []  

// REGISTER
export const createUser = (req, res) => {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
        return res.status(400).send("All fields required")
    }

    const existingUser = users.find(u => u.email === email)

    if (existingUser) {
        return res.status(400).send("User already exists")
    }

    users.push({ name, email, password })

    res.send("User Registered Successfully ✅")
}

// LOGIN
export const loginUser = (req, res) => {
    const { email, password } = req.body

    const user = users.find(u => u.email === email)

    if (!user) {
        return res.status(400).send("User not found")
    }

    if (user.password !== password) {
        return res.status(400).send("Incorrect password")
    }

    res.send("Login Successful")
}