import { Link } from "react-router-dom"

function Login(){
    return(
        <div className='w-full min-h-screen flex justify-center'>
        <div className='w-full max-w-sm min-h-screen border-gray-300 border flex place-items-start rounded-md'>
            <div className='w-full p-4 mb-4'>
                <h1 className='text-3xl font-medium mb-2'>Signin to your <br /> PopX account</h1>
                <p className='text-gray-600 mb-6'>Lorem ipsum dolor sit amet,<br /> consectetur adipisicing elit,</p>

                <p className="text-[16px] text-violet-800 ml-1 mt-1">Email address</p>
                <input type="email" className="w-full border border-gray-400 rounded-md p-2 pl-2 mb-2" />

                <p className="text-[16px] text-violet-800 ml-1 mt-1">Password</p>
                <input type="password" className="w-full border border-gray-400 rounded-md p-2 pl-2 mb-2" />

                <Link to={'/profile'}><button className='w-full p-3 bg-violet-700 rounded-md font-semibold text-white mt-2 mb-1 cursor-pointer'>Login</button></Link>
            </div>
        </div>
    </div>
    )
}

export default Login