import { Enrollment } from "@/types/Enrollment";
import api from "./api";

export const CreateEnrollment=async(data:Enrollment)=>{
    await api.post("/enrollments/createenrollment",data);
}


export const AllEnrollments=async()=>{
    await api.get("/enrollments/AllEnrollments");
}


export const getenrollmentsbasedonuserid=async(userid:number)=>{
    await api.post(`/enrollments/user${userid}`)
}

export const getenrollmetsbasedoncourseid=async(courseid:number)=>{
    await api.post(`enrollments/course/${courseid}`);
}


export const checkenrollment=async(data:Enrollment)=>{
    await api.post('enrollments/checkenrollment',data);
}


export const deleteenrollment=async(id:number)=>{
    await api.post(`enrollments/deleteenrollment/${id}`);
}
