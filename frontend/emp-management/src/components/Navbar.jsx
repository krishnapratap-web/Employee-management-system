

const Navbar = () => {
  return (
    <div className='bg-blue-200 flex justify-between items-center h-13 w-full px-4'>
        <figure className='flex gap-3'>
            
            <span className="font-bold">
                Employee Management
            </span>
        </figure>
        <div className='flex gap-4'>
            <div className='flex gap-2 cursor-pointer'>
                <span>
                Home
                </span>
                {/* <span>
                    Login/Signup
                </span> */}
            </div>
            <div className='pr-5'>
                <span className='font-bold '>
                    Admin
                </span>
                <span>
                    
                </span>
            </div>
        </div>
    </div>
  )
}

export default Navbar