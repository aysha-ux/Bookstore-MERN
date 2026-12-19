import React, { use, useEffect, useState } from 'react'
import { FaBars, FaFacebookSquare, FaInstagram, FaPowerOff, FaUser } from 'react-icons/fa'
import { FaGear, FaXTwitter } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import axiosInstance from '../../API/axiosInstance'

function Header() {

  const [toggle, setToggle] = useState(false)
  const [dp,setDp] = useState("")
  const [token,setToken] = useState("")
  const [dropDown,setDropdown] = useState(false)
  const [userId,setUserId] = useState("")

  useEffect(()=>{
    if(sessionStorage.getItem("token") && sessionStorage.getItem("users")){
      const userToken = sessionStorage.getItem("token")
      const user = JSON.parse(sessionStorage.getItem("users"))
      setDp(user?.picture)
      setToken(userToken)
      setUserId(user?._id)
    }
  },[token])

  return (
    <>
      {/* Header top part */}
      <div className='grid grid-cols-3 p-3'>
        {/* Logo */}
        <div className='flex items-center'>
    <img width={'40px'} height={'40px'} style={{borderRadius:'50%'}} src="https://pngimg.com/uploads/book/book_PNG2107.png" alt="profile icon" />
          
          <h1 className='text-2xl ms-3 font-bold md:hidden'>Bookstore</h1>
        </div>
        {/* Title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-3xl font-bold'>Bookstore</h1>
        </div>
        {/* Login */}
        <div className='md:flex items-center justify-end hidden'>
          <FaInstagram />
          <FaXTwitter className='mx-2' />
          <FaFacebookSquare />

    {
            !token ?
              <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white'> <FaUser className='me-1' /> Login</Link>
              :
              <div>
                {/* Profile icon */}
                <button onClick={()=>setDropdown(!dropDown)} className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1'>
<img
  width={'40px'}
  height={'40px'}
  style={{ borderRadius: '50%' }}
  src={
    dp == ""
      ? "https://static.vecteezy.com/system/resources/thumbnails/036/594/092/small_2x/man-empty-avatar-photo-placeholder-for-social-networks-resumes-forums-and-dating-sites-male-and-female-no-photo-images-for-unfilled-user-profile-free-vector.jpg"
      : dp.startsWith("https://lh3.googleusercontent.com")
        ? dp
        : `${axiosInstance.defaults.baseURL}/uploads/${dp}`
  }
  alt="profile icon"
/>                </button>
                {/* dropdown menu */}
                { dropDown &&
                  <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/9'>
                    {/* profile link */}
                    <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><FaGear className='me-1'/> Profile</Link>
                    {/* logout button */}
                    <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff className='me-1'/> Logout</button>
                  </div>
                }
              </div>
          }
        </div>
      </div>
      {/* Navigation part */}
      <nav className='bg-black w-full text-white md:flex justify-center items-center p-3'>
        {/* Menu & login at small screen */}
        <div className='flex justify-between items-center text-2xl md:hidden'>
          <button onClick={()=>setToggle(!toggle)}><FaBars /></button>
          
      {
            !token ?
              <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white'> <FaUser className='me-1' /> Login</Link>
              :
              <div>
                {/* Profile icon */}
                <button onClick={()=>setDropdown(!dropDown)} className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1'>
<img
  width={'40px'}
  height={'40px'}
  style={{ borderRadius: '50%' }}
  src={
    dp == ""
      ? "https://static.vecteezy.com/system/resources/thumbnails/036/594/092/small_2x/man-empty-avatar-photo-placeholder-for-social-networks-resumes-forums-and-dating-sites-male-and-female-no-photo-images-for-unfilled-user-profile-free-vector.jpg"
      : dp.startsWith("https://lh3.googleusercontent.com")
        ? dp
        : `${axiosInstance.defaults.baseURL}/uploads/${dp}`
  }
  alt="profile icon"
/>                </button>
                {/* dropdown menu */}
                { dropDown &&
                  <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/9'>
                    {/* profile link */}
                    <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><FaGear className='me-1'/> Profile</Link>
                    {/* logout button */}
                    <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff className='me-1'/> Logout</button>
  </div>
  }
</div>
}
  </div>
  <ul className={toggle? 'flex flex-col':'md:flex hidden'}>
    <li><Link to={'/'} className='md:mx-4'>HOME</Link></li>
    <li><Link to={'/books'} className='md:mx-4'>BOOKS</Link></li>
    <li><Link to={'/contact'} className='md:mx-4'>CONTACT</Link></li>
  </ul>
</nav>
</>
)
}

export default Header




//     <img width={'40px'} height={'40px'} style={{borderRadius:'50%'}} src={dp=="" ? "https://static.vecteezy.com/system/resources/thumbnails/036/594/092/small_2x/man-empty-avatar-photo-placeholder-for-social-networks-resumes-forums-and-dating-sites-male-and-female-no-photo-images-for-unfilled-user-profile-free-vector.jpg" : `http://localhost:3000/uploads/${dp}`} alt="profile icon" />

