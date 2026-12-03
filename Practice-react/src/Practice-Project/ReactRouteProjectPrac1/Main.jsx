import { BrowserRouter,Routes,Route } from "react-router-dom"
import Dashboard from "./DashboardPage"
export default function Main(){


    return(
        <BrowserRouter>
         <Dashboard/>
        </BrowserRouter>
    )
}