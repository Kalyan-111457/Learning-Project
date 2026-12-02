import api from "./api";
import { CourseSection } from "@/types/CourseSection";

export const updateandcreatesection=async (data:CourseSection)=>{

    const response=await api.post("/sections/createandupdatesection",data);

    return response.data
}

export const allsections=async()=>{
    const response=await api.get("/sections/AllSections");
    return response.data
}

export const sectionsbycourse=async(id:number)=>{
    const response=await api.get(`/sections/course/${id}`);

    return response.data
}

export const getsectionbyid=async(id:number)=>{
    const response=await api.post(`/sections/${id}`);

    return response.data
}


export const deletesection=async(id:number)=>{
    const response=await api.post( `/sections/deletesection/${id}`);
    return response.data
}


export const reordersectionsbasedoncourseid=async(id:number)=>{
    const response=await api.post(`/sections/reorder/${id}`);
    return response.data
}