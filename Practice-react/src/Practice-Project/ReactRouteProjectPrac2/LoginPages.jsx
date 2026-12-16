export default function LoginPages(){
    return(
        <div className="bg-gray-700 w-screen h-screen flex justify-center items-center">
            <div className="bg-white w-96 h-96 rounded-xl p-6">
                <div className="flex justify-center items-center">
                    <div className="pb-5"><h1 className="text-lg font-bold">LOGIN</h1></div>
                </div>
                <div className="bg-red-800 w-full h-20 flex justify-center items-center">
                    <div>
                        <label>username</label>
                        <input type="text" />
                    </div>
                </div>
                <div className="bg-red-800 w-full h-20 flex justify-center items-center">
                    <div>
                         <label>password</label>
                        <input type="text" />
                    </div>
                </div>
                <div className="bg-red-800 w-full h-20 flex justify-center items-center">
                    <div>
                        <button>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    )
}