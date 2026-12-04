import { BrowserRouter,Routes,Route } from "react-router-dom"
import Dashboard from "./DashboardPage"
import LoginPage from "./LoginPage"
export default function Main(){

    const Account = [{
     useId : 1 , Email :"Aaronguillermo" ,Password : 12345,   
    }]

    const [emailInput,setEmailInput] = useState("");
     const [passwordInput,setPasswordInput] = useState("");

    return(
        <BrowserRouter>
        

         <Routes>
          
            <Route path="/" element = { <LoginPage
            emailInput ={emailInput}
            setEmailInput = {setEmailInput}
            />}> </Route>
            <Route path="/Dashboard" element = {<Dashboard/>}></Route>
         
         </Routes>
        </BrowserRouter>
    )
}