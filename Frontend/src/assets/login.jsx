import { useState } from "react";
import axios from "axios"
import { useNavigate } from "react-router-dom";
import bgimg from "../image/bgimg.jpg"
function Login() {
   const [email, setemail] = useState("")
   const [pass, setpass] = useState("")
   const [err, seterr] = useState("")
   const Navigate = useNavigate()
    
   function handleemail(evt) {
      setemail(evt.target.value)
   }
   function handlepass(evt) {
      setpass(evt.target.value)
   }
   function handlelogin(evt) {
      evt.preventDefault()
      seterr("")
      if (email === "" || pass === "") {
         seterr("Please fill all the fields")
         return
      }

      if (!email.includes("@")) {
         seterr("Enter valid email id")
         return
      }

      if (pass.length < 6) {
         seterr("Password must have atleast 6 characters")
         return
      }
        Check()
   }
    function Check() {
       axios.post("https://loginpage-ll92.vercel.app/", { "email": email, "password": pass })
      .then(function (data) {
         if (data.data === true) {
             console.log("Backend response:", data.data)
            Navigate("/success")
         }         
      }).catch(function(error){console.log("Login error:", error)
        seterr("Server connection failed")})}
       
       
   return (<div className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4" style={{ backgroundImage: `url(${bgimg})` }}>

      <div className="w-90  opacity-65 bg-blue-300/80 p-9 text-2xl rounded-2xl "  ><h1 className="text-3xl mb-2"> Welcome !</h1>
         <p className="text-gray-700 mb-5">Sign in your account..</p>
         <form method="post" ><label> Your Email:</label><br></br><input onChange={handleemail} name="email" type="text" placeholder="Enter yout email" className="border-1 rounded border-gray-500 p-1 mt-2 mb-3"></input><br></br>
            <label>Password:</label><br></br><input onChange={handlepass} type="password" name="password" className="border-1 rounded-sm border-gray-500 p-1 mt-2" placeholder="Enter your password"></input>
            <p className="text-red-600">{err}</p>
            <button onClick={handlelogin} className="bg-black text-white mt-5 w-70 border-0 p-2 w-20 rounded-2xl hover:bg-gray-800 active:scale-95">Login</button></form></div></div >)
}
export default Login