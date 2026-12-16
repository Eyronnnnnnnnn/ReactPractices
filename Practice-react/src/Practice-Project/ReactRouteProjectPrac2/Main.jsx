import { BrowserRouter,Route,Routes } from "react-router-dom"
import LoginPages from "./LoginPages"
export default function Main(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element ={<LoginPages/>}></Route>
        </Routes>
        </BrowserRouter>
    )
}