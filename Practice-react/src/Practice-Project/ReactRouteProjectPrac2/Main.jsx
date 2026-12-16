import { BrowserRouter,Route,Routes } from "react-router-dom"
import LoginPages from "./LoginPages"
import DashBoard from "./DashBoard"
import RegisterPage from "./RegisterPage"
import { useState } from "react"
export default function Main(){

     const account = {
        username : "Aaronguillermo", password : "1234"
     }


    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element ={<LoginPages
            account = {account}
            />}></Route>

            <Route path ="/DashBoard" element ={<DashBoard/>}></Route>
            <Route path="/RegisterPage" element = {<RegisterPage/>}></Route>
        </Routes>
        </BrowserRouter>
    )
}