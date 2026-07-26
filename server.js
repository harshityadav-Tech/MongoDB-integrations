const express = require('express')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const app = express()
dotenv.config() // Load the environment variables

mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('DB Connected Successfully')
    })
    .catch(error => {
        console.log('Error', error)
    })

const userRoutes = require('./routes/userRoute')
app.use(express.json())
app.use('/user', userRoutes)

app.listen(3000, () => {
    console.log('Server started')
})