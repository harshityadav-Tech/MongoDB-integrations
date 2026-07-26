const User = require('../models/User.js')
const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const user = new User({
            name,
            email,
            password,
        })
        const savedUser = await user.save()
        res.status(201).json(savedUser)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}
module.exports = { createUser }