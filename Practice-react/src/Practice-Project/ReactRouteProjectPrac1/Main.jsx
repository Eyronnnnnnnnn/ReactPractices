import { BrowserRouter,Routes,Route} from "react-router-dom"
import { useState } from "react"
import Dashboard from "./DashboardPage"
import LoginPage from "./LoginPage"
import RegisterPage from "./RegisterPage"
export default function Main(){

    const [Account,setAccount] =useState( [{
     useId : 1 , Email :"Aaronguillermo" ,Password : 12345   
    }])
    
   
    const [newId ,setnewId] = useState(2)

    const [studentId,setStudentId] = useState("");
    const [passwordInput,setPasswordInput] = useState("");

    const [newStudentId ,setNewStudentId] = useState("");
    const [newPassword , setNewPassword] = useState("");

    const AddAccount = ()=>{

        const newAccountList ={
            UserId : newId ,
            Email : newStudentId,
            Password : newPassword
        }

       setAccount([...Account,newAccountList])
      setnewId(newId => newId + 1)
    }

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
            <Route path="/RegisterPage" element = {<RegisterPage
            setNewStudentId = {setNewStudentId}
            newStudentId={newStudentId}
            newPassword = {newPassword}
            setNewPassword = {setNewPassword}
            AddAccount = {AddAccount}
            />}></Route>
         
         </Routes>
        </BrowserRouter>
    )
}