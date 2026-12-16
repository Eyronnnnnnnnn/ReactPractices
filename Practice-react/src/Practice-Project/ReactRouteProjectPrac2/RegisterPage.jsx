import { NavLink } from "react-router-dom"
export default function RegisterPage(){
    return(
        <div className="bg-gradient-to-br from-gray-900 via-slate-800 to-gray-700 w-screen min-h-screen flex justify-center items-center p-4">

            <div className="bg-white w-full max-w-md rounded-2xl p-8 shadow-2xl">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Register
                    </h1>
                    <p className="text-gray-500 text-sm mt-2">
                        Please Register a new Account
                    </p>
                </div>

                {/* Username */}
                <div className="mb-5">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Username
                    </label>
                    <input
                        type="text"
                        placeholder="Enter your username"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                </div>

                {/* Password */}
                <div className="mb-7">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                </div>

                 <div className="mb-7">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                </div>

                {/* Submit Button */}
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition duration-300">
                    Register
                </button>

                {/* Footer */}
                <p className="text-center text-sm text-gray-500 mt-7">
                   Already have an Account?
                   
                    <NavLink
                    className="text-blue-600 font-semibold ml-1 cursor-pointer hover:underline"
                    to = "/">Sign un</NavLink>
                </p>

            </div>
        </div>
    )
}
