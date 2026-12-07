import { Enrollment } from "@/types/Enrollment";
import api from "./api";

export const CreateEnrollment=async(data:Enrollment)=>{
    return (await api.post("/enrollments/createenrollment",data)).data;
}


export const AllEnrollments=async()=>{
    return (await api.get("/enrollments/AllEnrollments")).data;
}


export const getenrollmentsbasedonuserid=async(userid:number)=>{
    return (await api.get(`/enrollments/user/${userid}`)).data;
}

export const getenrollmetsbasedoncourseid=async(courseid:number)=>{
    return (await api.get(`/enrollments/course/${courseid}`)).data;
}


export const checkenrollment=async(data:Enrollment)=>{
    return (await api.post('/enrollments/checkenrollment',data)).data;
}


export const deleteenrollment=async(id:number)=>{
    await api.post(`/enrollments/deleteenrollment/${id}`);
    return id;
}
