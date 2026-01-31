import { Link } from "react-router-dom"

function Signup(){

    return(
        <div className='w-full min-h-screen flex justify-center'>
        <div className='w-full max-w-sm min-h-screen border-gray-300 border flex place-items-start rounded-md'>
            <div className='w-full p-4 mb-4'>
                <h1 className='text-3xl font-medium mb-2'>Create your <br /> PopX account</h1>
                <p className="text-[16px] text-violet-800 ml-1 mt-4">Full Name<span className="text-red-600">*</span></p>
                <input defaultValue="Marry Doe" type="text" className="w-full border border-gray-400 rounded-md p-2 pl-2 mb-2" />

                <p className="text-[16px] text-violet-800 ml-1 mt-1">Phone number<span className="text-red-600">*</span></p>
                <input type="text" defaultValue="9666708265" className="w-full border border-gray-400 rounded-md p-2 pl-2 mb-2" />

                <p className="text-[16px] text-violet-800 ml-1 mt-1">Email address<span className="text-red-600">*</span></p>
                <input type="email" defaultValue="Marry@gmail.com" className="w-full border border-gray-400 rounded-md p-2 pl-2 mb-2" />

                <p className="text-[16px] text-violet-800 ml-1 mt-1">Password<span className="text-red-600">*</span></p>
                <input type="password" defaultValue="MarryDoe65" className="w-full border border-gray-400 rounded-md p-2 pl-2 mb-2" />

                <p className="text-[16px] text-violet-800 ml-1 mt-1">Company name<span className="text-red-600">*</span></p>
                <input type="text" defaultValue="Marry Doe Solutions" className="w-full border border-gray-400 rounded-md p-2 pl-2 mb-2" />

                <p className="text-[16px] ml-1 mt-1">Are you an Agency?<span className="text-red-600">*</span></p>
                <label htmlFor="agency">
                    <input type="radio" name="agency"/>Yes
                    <input type="radio" name="agency" className="ml-5"/>No
                </label>

                <Link to={'/profile'}><button className='w-full p-3 bg-violet-700 rounded-md font-semibold text-white mt-2 cursor-pointer'>Create Account</button></Link>
            </div>
        </div>
    </div>
    )
}
export default Signup