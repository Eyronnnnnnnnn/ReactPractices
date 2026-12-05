import { NavLink,useNavigate } from "react-router-dom"
      
export default function RegisterPage({newStudentId,newPassword,setNewStudentId,setNewPassword,AddAccount}){
       const navigate = useNavigate()
         return(
        <div className="bg-gray-700/80 h-screen w-screen flex justify-center items-center">
            
            <div className="bg-white w-96 h-auto rounded-2xl shadow-2xl overflow-hidden">

                {/* Header of the login */}
                <div className="flex justify-center items-center h-24">
                    <div className="text-2xl font-bold text-gray-800">
                        <h1>REGISTER TO MMSU</h1>
                    </div>
                </div>

                {/* Student ID */}
                <div className=" w-full py-5 flex justify-center">
                    <div className="w-80">
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Student ID
                        </label>

                        <input
                           value={newStudentId}
                           onChange = {(e)=>setNewStudentId(e.target.value)}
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
                            value={newPassword}
                            onChange={(e)=>setNewPassword(e.target.value)}
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-gray-800"
                        />
                    </div>
                </div>
                        <div className=" w-full py-5 flex justify-center">
                    <div className="w-80">
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Student Password
                        </label>

                        <input
                       
                            type="password"
                            placeholder="Confirm Password"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-gray-800"
                        />
                    </div>
                </div>

                {/* Login Button */}
                <div className="flex justify-center items-center py-6">
                    <button
                   onClick={()=>{
                    AddAccount()
                    navigate("/LoginPage")
                   }}
                    className="bg-gray-800 text-white font-semibold w-80 py-3 rounded-lg hover:bg-gray-900 transition">
                       Register
                    </button>
                </div>

            </div>
        </div>
    )
    }
   

