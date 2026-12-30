import apiService from "../API/apiService";

// regster ap:called by Auth component when register button clicked
export const registerAPI = async(userData)=>{
    return await apiService("POST","/register",userData)
}

// login api : called by Auth component when Login button clicked

export const loginAPI = async(userData)=>{
  return await apiService("POST","/login",userData)
}

// login api : called by Auth component when Login button clicked

export const googleLoginAPI = async(userData)=>{
  return await apiService("POST","/google-login",userData)
}

// useredit : called by edit component when Login button clicked

export const userUpdateAPI = async(userId,userData)=>{
  return await apiService("PUT",`/user/${userId}`,userData)
}

// add book : called by uploadbooks component when add book button clicked

export const addBookAPI = async (bookDetails) => {
    return await apiService("POST", "/books", bookDetails)
}

// get home page books : called by Home component when page opens

export const getHomePageBookAPI = async()=>{
    return await apiService("GET", "/home-books", {})
}

// get all books : called by Book component when page opens

export const getAllBooksAPI = async()=>{
    return await apiService("GET", "/all-books", {})
}