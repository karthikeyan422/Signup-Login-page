import {Link} from "react-router-dom"
function Login() {

    return (
        <div className="bg-black p-10 ">

            <div className="bg-white p-9 rounded-lg">

                <h1 className="text-2xl font-bold ">Hey Hi :)</h1>
                <p className="text-gray-600">I help you manage your activites after you login. :)</p>

                <div className="flex flex-col gap-2 w-52 my-4">

                    <input type="text"
                        className="border border-black rounded-md bg-transparent p-1"
                        placeholder=" userName" />
                  
                    <input type="text"
                        className="border border-black rounded-md bg-transparent p-1"
                        placeholder=" password" />

                        <button className="bg-green-400 text-white py-2 px-4 rounded-md hover:bg-green-600 w-20">
                            Login
                        </button>

                </div>
                <p className="text-gray-600">Don't have an account? <Link to="/Signup" className="underline text-blue-500">Signup</Link> </p>



            </div>


        </div>
    )

}

export default Login