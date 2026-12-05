import { BrowserRouter,Routes,Route} from "react-router-dom"
import { useState } from "react"
import Dashboard from "./DashboardPage"
import LoginPage from "./LoginPage"
import RegisterPage from "./RegisterPage"
export default function Main(){

    const Account = [{
     useId : 1 , Email :"Aaronguillermo" ,Password : 12345   
    }]

    const [studentId,setStudentId] = useState("");
    const [passwordInput,setPasswordInput] = useState("");

    return(
        <BrowserRouter>
        

         <Routes>
          
            <Route path="/" element = { <LoginPage
            studentId ={studentId}
            setStudentId = {setStudentId}
            passwordInput = {passwordInput}
            setPasswordInput = {setPasswordInput}
            Account={Account}

            />}> </Route>
            <Route path="/Dashboard" element = {<Dashboard/>}></Route>
            <Route path="/RegisterPage" element = {<RegisterPage/>}></Route>
         
         </Routes>
        </BrowserRouter>
    )
}