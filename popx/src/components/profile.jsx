

function Profile(){
    return(
        <div className='w-full min-h-screen flex justify-center'>
        <div className='w-full max-w-sm min-h-screen border-gray-300 border flex place-items-start rounded-md'>
            <div className='w-full pb-4 border-b border-dashed border-gray-400'>
                <div className="w-full p-4 shadow-md">
                    <h1>Account Settings</h1>
                </div>

                <div className=" w-full p-4 flex mt-3">
                    <img src="https://img.freepik.com/free-photo/front-view-business-woman-suit_23-2148603018.jpg?semt=ais_hybrid&w=740&q=80" alt="" className="w-3/12 rounded-full"/>
                    <div>
                        <p className="text-lg ml-5">Marry Doe</p>
                        <p className="text-md text-gray-500 ml-5">Marry@Gmail.com</p>
                    </div>
                </div>
                <p className="p-4 text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi quidem nihil vel autem quis itaque natus quas, dolorum ad incidunt, ab cumque numquam dignissimos debitis voluptatem praesentium fuga cum iste.</p>
            </div>
        </div>
    </div>
    )
}
export default Profile