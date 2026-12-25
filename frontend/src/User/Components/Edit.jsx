
import React, { useState } from 'react'
import { FaPen } from 'react-icons/fa'
import { FaX } from 'react-icons/fa6'
import axiosInstance from '../../API/axiosInstance'
import { useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { userUpdateAPI } from '../../services/allAPI'
import { useNavigate } from 'react-router-dom'

function Edit() {
  const navigate =useNavigate()
  const [offCanvas, setOffCanvas] = useState(false)
  const [userDetails,setUserDetails] = useState({
    username:"",password:"",cPassword:"",picture:"",role:"",bio:"",id:""
  })
  const [existingPicture,setExistingPicture] = useState("")
  const [preview,setPreview]=useState("")
  const [imageFileType,setImageTypeFile]=useState(true)
const [passwordMatch,setPasswordMatch] = useState(false)

  useEffect(()=>{
  if(sessionStorage.getItem("users")){
    const user = JSON.parse(sessionStorage.getItem("users"))
    setUserDetails({...userDetails,username:user.username,role:user.role,bio:user.bio,id:user._id})
    setExistingPicture(user?.picture || "")
  }
},[])
//   console.log(userDetails);
//   console.log(existingPicture);
  
const handleFileUpload = (e) => {
  // console.log(e.target.files[0]);
  const imageFile = e.target.files[0]
  if(imageFile.type.startsWith("image/")){
    setUserDetails({...userDetails,picture:e.target.files[0]})
    const url = URL.createObjectURL(e.target.files[0])
    setPreview(url)
    setImageTypeFile(true)
  }else{
    setImageTypeFile(false)
  }
}

const checkPasswordMatch = (data)=>{
  setUserDetails({...userDetails,cPassword:data})
  userDetails.password == data ? setPasswordMatch(false) : setPasswordMatch(true)
}

const resetProfileForm = () => {
  const user = JSON.parse(sessionStorage.getItem("users"))
  setUserDetails({username:user.username,role:user.role,bio:user.bio,id:user._id,password:"",cPassword:"",picture:""})
  setExistingPicture(user.picture)
  setPreview("")
  setImageTypeFile(true)
  setPasswordMatch(false)
}

const handleUserUpdate = async ()=> {
  const {username,password,cPassword,bio,id,picture} = userDetails
  if(!username || !password || !cPassword || !bio){
    toast.info("Please fill the form completely")
  }else if(!passwordMatch){
    const reqBody = new FormData()
    for(let key in userDetails){
      if(key!="picture"){
reqBody.append(key, userDetails[key])
      }else{
        preview ? reqBody.append("picture",picture) : reqBody.append("picture",existingPicture)
      }
    }

   // api call
const result = await userUpdateAPI(id,reqBody)
console.log(result)
if(result.status==200){
  toast.success("User Profile updated successfully..Please Login!!!")
  setTimeout(() => {
    sessionStorage.clear()
    navigate('/login')
  }, 1500);
}
  }
}
return (
        <>

            <div>
                {/* Button */}
                <button onClick={() => setOffCanvas(true)} className='bg-black text-white font-bold p-2 flex items-center justify-center rounded hover:bg-white hover:text-black border'>
                    <FaPen className='me-2' /> EDIT
                </button>

                {/* Offcanvas */}
                {offCanvas &&
                    <>
                        <div className='bg-gray-500/75 inset-0 fixed w-full h-full z-40'></div>

                        <div className='bg-white h-full z-50 fixed w-80 top-0 left-0'>

                            {/* head */}
                            <div className='flex justify-between items-center mb-5 bg-black text-white p-3 text-2xl'>
                                <h1>Update User Profile</h1>
                                <FaX onClick={() => setOffCanvas(false)} />
                            </div>

                            {/* Body */}
<div className='flex justify-center items-center my-5 flex-col'>
  <label htmlFor="userProfile">
    <input onChange={e=>handleFileUpload(e)} type="file" id='userProfile' hidden />
    {
      existingPicture == "" ?
      <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview?preview:"https://static.vecteezy.com/system/resources/thumbnails/036/594/092/small_2x/man-empty-avatar-photo-placeholder-for-social-networks-resumes-forums-and-dating-sites-male-and-female-no-photo-images-for-unfilled-user-profile-free-vector.jpg"} alt="user" />
      :
      existingPicture.startsWith("https://lh3.googleusercontent.com")?
      <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview?preview:existingPicture} alt="user" />
      :
      <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview?preview:`${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} alt="user" />
    }
<span style={{ marginLeft: '60px', marginTop: '-25px' }} className='bg-black text-white px-2 py-2 rounded fixed'><FaPen /></span>
  </label>
{!imageFileType && <div className='mt-5 text-yellow-500 text-sm'>*Please upload image file</div>
}                                {/* username */}
                                <div className='mt-10 mb-3 w-full px-5'>
<input value={userDetails.username} onChange={e => setUserDetails({...userDetails, username: e.target.value})} type='text' placeholder='Username' className='w-full bg-gray-100 rounded p-2' />
                                </div>

                                {/* Password */}
                                <div className='mb-3 w-full px-5'>
<input value={userDetails.password} onChange={e => setUserDetails({...userDetails, password: e.target.value})} type='password' placeholder='New Password' className='w-full bg-gray-100 rounded p-2' />
                                </div>

                                {/* new Password */}
                                <div className='mb-3 w-full px-5'>
<input value={userDetails?.cPassword} onChange={e=>checkPasswordMatch(e.target.value)} type="password" placeholder='Confirm Password' className='w-full bg-gray-100 rounded p-2' />                                </div>
{passwordMatch && <div className='text-sm text-yellow-500 mb-3'>*Password and confirm password must be same</div>
}                                {/* Bio */}
                                <div className='mb-3 w-full px-5'>
<input value={userDetails.bio} onChange={e => setUserDetails({...userDetails, bio: e.target.value})} type='text' placeholder='Bio' className='w-full bg-gray-100 rounded p-2' />                                </div>

                                {/* reset & update */}
                                <div className='flex justify-end mt-5 px-5 w-full'>
<button onClick={resetProfileForm} className='bg-yellow-600 text-white px-5 py-1 font-bold rounded'>RESET</button>                                    <button onClick={handleUserUpdate} className='bg-green-600 text-white px-5 py-1 font-bold rounded ms-3'>UPDATE</button>
                                </div>
                            </div>
                        </div>
                    </>
                }
                        <ToastContainer position='top-center' theme='colored' autoClose={3000} />
                
            </div>

        </>
    )
}

export default Edit
