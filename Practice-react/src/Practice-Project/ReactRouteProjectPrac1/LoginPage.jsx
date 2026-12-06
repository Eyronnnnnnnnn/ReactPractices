import { NavLink,useNavigate } from "react-router-dom"
      
export default function LoginPage({studentId,setStudentId,passwordInput,setPasswordInput,Account}){
    const navigate = useNavigate()
    function HandleClick(){
        // Account.Email.some === studentId && Account[0].Password === passwordInput.toString() 
        if(Account.some((user)=>(
            user.Email === studentId && user.Password === passwordInput.toString();
        ))){
        navigate("/Dashboard")
        }else{
            alert("Wrong Credentials")
        }
        console.log(Account)
          console.log(Account.email)
            console.log(typeof passwordInput)

        
    }
    return(
        <div className="bg-gray-700/80 h-screen w-screen flex justify-center items-center">
            
            <div className="bg-white w-96 h-auto rounded-2xl shadow-2xl overflow-hidden">

                {/* Header of the login */}
                <div className="flex justify-center items-center h-24">
                    <div className="text-2xl font-bold text-gray-800">
                        <h1>LOGIN TO MMSU</h1>
                    </div>
                </div>

                {/* Student ID */}
                <div className=" w-full py-5 flex justify-center">
                    <div className="w-80">
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Student ID
                        </label>

                        <input
                        value={studentId}
                        onChange={(e)=>setStudentId(e.target.value)}
                            type="text"
                            placeholder="Enter your Student ID"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-gray-800"
                        />
                    </div>
                </div>

                {/* Student Password */}
                <div className=" w-full py-5 flex justify-center">
                    <div className="w-80">
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Student Password
                        </label>

                        <input
                        value={passwordInput}
                        onChange={(e)=>setPasswordInput(e.target.value)}
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-gray-800"
                        />
                    </div>
                </div>

                {/* Login Button */}
                <div className="flex justify-center items-center py-6">
                    <button
                    onClick={HandleClick}
                    className="bg-gray-800 text-white font-semibold w-80 py-3 rounded-lg hover:bg-gray-900 transition">
                        LOGIN
                    </button>
                </div>
                <NavLink to= "/RegisterPage">Register</NavLink>

            </div>
        </div>
    )
}
