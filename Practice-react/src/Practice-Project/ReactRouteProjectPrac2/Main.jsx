import { BrowserRouter,Route,Routes } from "react-router-dom"
import LoginPages from "./LoginPages"
import { useState } from "react"
export default function Main(){

     const account = {
        username : "Aaronguillermo", password : "1234"
     }


    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element ={<LoginPages/>}></Route>
        </Routes>
        </BrowserRouter>
    )
}