
const express = require("express")
const cors = require("cors")

const app = express()

const allowedOrigins = [
    "http://localhost:5173",
    "https://loginpage-jj8o.vercel.app",
    "https://loginpage-l6uf.vercel.app"
]

app.use(cors({
    origin: function (origin, callback) {

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true)
        }
        else {
            callback(new Error("Not allowed by CORS"))
        }

    }
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

let email = "sujin22@gmail.com"
let password = "Sujin.s22"

app.get("/", function(req, res) {
    res.send("Backend is running successfully!")
})

app.post("/", function(req, res) {

    if (
        email === req.body.email &&
        password === req.body.password
    ) {
        res.json(true)
    }
    else {
        res.json(false)
    }

})

module.exports = app
