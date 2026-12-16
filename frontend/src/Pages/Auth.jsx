import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../User/Components/Header'
import Footer from '../Components/Footer'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { googleLoginAPI, loginAPI, registerAPI } from '../services/allAPI'
import { ToastContainer, toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";



function Auth({ insideRegister }) {

  const [togglePasswordType, settogglePasswordType] = useState(false)
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      username: "Demo",
      email: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, "Must be atleast 3 characters").required("required"),
      email: Yup.string().email("Invalid email").required("required"),
      password: Yup.string().required("required")
    }),
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      if (insideRegister) {
        handleRegister(values)

      } else {
        console.log("Login Api call");
        handleLogin(values)

      }
      resetForm()
    }
  })

  const handleLogin = async (userData) => {
    const result = await loginAPI(userData)
    console.log(result);
    if (result.status == 200) {
      toast.success("Login Successfull")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("users", JSON.stringify(result.data.user))
      setTimeout(() => {
        if (result.data.user.role == 'admin') {
          navigate('/admin')
        } else {
          navigate('/')
        }
      }, 2500)

    } else {
      toast.error(result.response)
    }
  }

  const handleRegister = async (userData) => {
    const result = await registerAPI(userData)
    console.log(result);
    if (result.status == 201) {
      toast.success("Register Successfull..Please Login")
    } else {
      toast.error(result.response)
    }
    navigate('/login')
  }

  const handleGoogleLogin = async (credentialResponse) => {
    console.log(credentialResponse);

    const {email,name,picture}=jwtDecode(credentialResponse.credential)
    console.log(email,name,picture);
    
   // api call
const result = await googleLoginAPI({username:name,email,picture,password:"googlePassword"})
if(result.status==200){
  toast.success("Login Successfull")
  sessionStorage.setItem("token",result.data.token)
  sessionStorage.setItem("users",JSON.stringify(result.data.user))
  setTimeout(() => {
    if(result.data.user.role=='admin'){
      navigate('/admin')
    }else{
      navigate('/')
    }
  }, 2500);
}



  }


  return (

    <>
      <Header />

      <div className='w-full min-h-screen flex justify-center items-center bg-[url(landing.png)] bg-cover bg-center'>
        <div className='p-10'>
          <h1 className='font-bold text-4xl text-center text-white'>BOOKSTORE</h1>
          <div style={{ width: '400px' }} className="bg-black text-white p-5 flex justify-center items-center flex-col my-5" >
            <div style={{ width: '80px', height: '80px', borderRadius: '50%' }} className='border mb-5 flex justify-center items-center'><FaUser className='text-3xl ' />
            </div>
            <h1 className='text-2xl'>{insideRegister ? "Register" : "Login"}</h1>
            <form onSubmit={formik.handleSubmit} className='w-full my-5'>
              {/* username */}
              {
                insideRegister &&
                <>
                  <input name='username' value={formik.values.username} onChange={formik.handleChange} type="text" placeholder='Username' className='bg-white text-black p-2 my-5 w-full rounded' />
                  <div className='text-yellow-400 text-xs mb-4'>{formik.errors.username}</div>
                </>}
              {/* email */}
              <input name='email' value={formik.values.email} onChange={formik.handleChange} type="email" placeholder='Email' className='bg-white text-black p-2 mb-5 w-full rounded' />
              <div className='text-yellow-400 text-xs mb-4'>{formik.errors.email}</div>

              {/* password */}
              <div className='flex items-center'>
                <input name='password' value={formik.values.password} onChange={formik.handleChange} type={togglePasswordType ? "text" : "password"} placeholder='Password' className='bg-white text-black p-2 mb-5 w-full rounded' />
                {
                  togglePasswordType ?
                    <FaEyeSlash onClick={() => settogglePasswordType(!togglePasswordType)} className='text-gray-500 cursor-pointer' style={{ marginLeft: '-25px', marginTop: '-20px' }} />
                    :
                    <FaEye onClick={() => settogglePasswordType(!togglePasswordType)} className='text-gray-500 cursor-pointer' style={{ marginLeft: '-25px', marginTop: '-20px' }} />
                }

              </div>
              <div className='text-yellow-400 text-xs mb-4'>{formik.errors.password}</div>

              {/* forgot password */}
              <div className='flex justify-between mb-5'>
                <p className='text-xs text-orange-400'>*Never share your password with others</p>
                {
                  !insideRegister &&
                  <button className='text-xs underline'>Forgot password</button>
                }
              </div>
              {/* login-register button */}
              <div className='my-5 text-center'>
                {
                  insideRegister ?
                    <button type='submit' className='bg-green-800 w-full p-2 rounded'>Register</button>
                    :
                    <button type='submit' className='bg-green-800 w-full p-2 rounded'>Login</button>
                }

              </div>
              {/* google authentcaton */}
              {
                !insideRegister &&
                <div className='text-center my-5'>
                  <p>-----------------------------or---------------------------</p>
                  <div className='flex justify-center items-center w-full mt-2'>
                    <GoogleLogin
                      onSuccess={credentialResponse => {
                       handleGoogleLogin(credentialResponse);
                      }}
                      onError={() => {
                        console.log('Login Failed');
                      }}
                    />
                  </div>
                </div>
              }
              {/* new/already user */}
              <div className="text-center">
                {
                  insideRegister ?
                    <p className='text-blue-400'>Existing user?  <Link className='underline ms-4' to={'/login'}>Login</Link></p>
                    :
                    <p className='text-blue-400'>New user?  <Link className='underline ms-4' to={'/register'}>Register</Link></p>
                }
              </div>
            </form>
          </div>
        </div>
        <ToastContainer position='top-center' theme='colored' autoClose={3000} />
      </div>
      <Footer />
    </>
  )
}

export default Auth