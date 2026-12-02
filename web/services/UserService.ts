import { error } from "console";
import api from "./api";
import { User } from "@/types/User";

export const createandupdateuser = async (data: User) => {
    const response = await api.post("/Users/CreateAndUpdate", data);
    return response.data
}


export const deleteuser=async(id:number)=>{
    const response=await api.post(`/Users/DeleteUser/${id}`);
    return response.data
}


export const listofusers=async()=>{
    const response=await api.get("/Users/ListOfUsers");
    return response.data
}

export const login=async(email:string,password:string)=>{
    const response=await api.post("/Users/Login",null,{
        params:{
            email,
            password
        }
    });

    return response.data;
}