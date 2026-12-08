import apiService from "../API/apiService";

// regster ap:called by Auth component when register button clicked
export const registerAPI = async(userData)=>{
    return await apiService("POST","/register",userData)
}