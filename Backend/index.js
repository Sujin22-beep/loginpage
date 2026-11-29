const express = require("express")
const cors = require("cors")
const app = express()
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://loginpage-seven-nu.vercel.app/"
    ]
}))
let email = "sujin22@gmail.com"
let password = "Sujin.s22"
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.get("/", function(req, res) {
    res.send("Backend is running successfully!");
});
app.post("/",function(req,res){
if(email === req.body.email && password === req.body.password){
    res.json({success : true})
}
else{res.send({success :false})}

})
app.listen(3000,function(){
    console.log("Server Started....")
})