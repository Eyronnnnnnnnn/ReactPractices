import { BrowserRouter,Route,Routes } from "react-router-dom"
import Login from "../ReactRouteProjectPrac2/LoginPage"
export default function Main(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element ={<Login/>}></Route>
        </Routes>
        </BrowserRouter>
    )
}