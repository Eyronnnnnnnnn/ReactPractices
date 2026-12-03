import { BrowserRouter,Routes,Route } from "react-router-dom"
import Dashboard from "./DashboardPage"
import LoginPage from "./LoginPage"
export default function Main(){


    return(
        <BrowserRouter>
         <Dashboard/>

         <Routes>
            <Route path="/" element = { <Dashboard/>}> </Route>
            <Route path = ".LoginPage" element = {<LoginPage/>}></Route>
         </Routes>
        </BrowserRouter>
    )
}