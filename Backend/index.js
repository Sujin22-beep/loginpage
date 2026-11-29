const express = require("express")
const cors = require("cors")
const app = express()
app.use(cors({origin:"https://loginpage-twwb.vercel.app/"}))
let email = "sujin22@gmail.com"
let password = "Sujin.s22"
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.get("/", function(req, res) {
    res.send("Backend is running successfully!")
})
app.post("/",function(req,res){
if(email === req.body.email && password === req.body.password){
    res.json(true)
}
else{res.json(false)}

})
app.listen(3000,function(){
    console.log("Server Started....")
})