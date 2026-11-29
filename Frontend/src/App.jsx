import Login from "./assets/login"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Success from "./assets/success"

function App() {
  return (<div>
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Login/>}></Route>
      <Route path="/success" element={<Success/>}></Route>
      </Routes></BrowserRouter>
  </div>)
}
export default App