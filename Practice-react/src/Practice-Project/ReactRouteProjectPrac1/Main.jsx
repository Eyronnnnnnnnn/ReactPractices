import { BrowserRouter,Routes,Route } from "react-router-dom"
import Dashboard from "./DashboardPage"
import LoginPage from "./LoginPage"
export default function Main(){

    const Account = [{
     useId : 1 , Email :"Aaronguillermo" ,Password : 12345,   
    }]

    const [studentId,setStudentId] = useState("");
     const [passwordInput,setPasswordInput] = useState("");

    return(
        <BrowserRouter>
        

         <Routes>
          
            <Route path="/" element = { <LoginPage
            studentId ={studentId}
            setStudentId = {setStudentId}
            />}> </Route>
            <Route path="/Dashboard" element = {<Dashboard/>}></Route>
         
         </Routes>
        </BrowserRouter>
    )
}