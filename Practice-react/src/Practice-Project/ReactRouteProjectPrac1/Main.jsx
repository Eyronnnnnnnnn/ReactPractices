import { BrowserRouter,Routes,Route } from "react-router-dom"
import Dashboard from "./DashboardPage"
import LoginPage from "./LoginPage"
export default function Main(){

    return(
        <BrowserRouter>
        

         <Routes>
          
            <Route path="/" element = { <LoginPage/>}> </Route>
            <Route path="/Dashboard" element = {<Dashboard/>}></Route>
         
         </Routes>
        </BrowserRouter>
    )
}