import { BrowserRouter,Routes,Route,NavLink } from "react-router-dom"

function AboutPage(){
    return(
        <div className="bg-slate-400 h-screen w-screen">
            
        </div>
    )
}

function ContactPage(){
    return(
        <div className="bg-slate-400 h-screen w-screen">
            <h1>welcome to contact</h1>
            <p>aaronguillermo@gmail.com</p>
            <p>09485217546</p>
        </div>
    )
}



function HomePage(){
    return(
        <div className="bg-slate-800 w-screen h-screen">
            <header className="w-screen h-24 bg-yellow-900 flex justify-center items-center text-lg text-white">
                <div>
                    <h1>HomePage</h1>
                </div>
            </header>
            <div className="w-screen h-96 flex justify-center items-center">
              <div className="bg-orange-400 w-72 h-64 rounded-lg">
                <NavLink to = "/AboutPage">About</NavLink>
                <NavLink to = "/ContactPage">Contact</NavLink>
              </div>
            </div>
        </div>
    )
}

export default function ReactRouterpracv2(){
 return(
    <BrowserRouter>
    <Routes>
        <Route path ="/" element ={<HomePage/>}></Route>
        <Route path = "/AboutPage" element={<AboutPage/>}>About</Route>
        <Route path="/ContactPage" element ={<ContactPage/>}></Route>
    </Routes>
    </BrowserRouter>
 )
}