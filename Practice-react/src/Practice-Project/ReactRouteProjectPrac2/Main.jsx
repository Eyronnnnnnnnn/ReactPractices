import { BrowserRouter,Route,Routes } from "react-router-dom"
import LoginPage from "../ReactRouteProjectPrac2/LoginPage"
export default function Main(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element ={<LoginPage/>}></Route>
        </Routes>
        </BrowserRouter>
    )
}