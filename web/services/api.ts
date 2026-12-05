import axios from "axios";

export const api=axios.create({
    baseURL:process.env.PORT,
    withCredentials:true,
    headers:{
        "Content-Type":"application/json"
    }
})


export default api;