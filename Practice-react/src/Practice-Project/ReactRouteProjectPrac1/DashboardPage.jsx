    export default function Dashboard(){
        return(
            <div className="bg-gray-700/80 h-screen w-screen flex justify-center items-center">
                <div className="bg-white w-96 h-96 rounded-2xl">

                    {/* Header of the login */}
                    <div className=" flex justify-center items-center  h-20  ">
                        <div className="  text-2xl font-bold">
                            <h1>LOGIN TO MMSU</h1>
                        </div>
                    </div>
    
                <div className="bg-yellow-400 w-full h-16 flex justify-center items-center">
                    <div>
                        <label>Student ID</label>
                        <input type="text" />
                        
                    </div>
                </div>


                    <div className="bg-yellow-400 w-full h-16 flex justify-center items-center">
                    <div>
                        <label>Student Password</label>
                        <input type="text" />
                    </div>
                </div>


                </div>
            </div>
        )
    }