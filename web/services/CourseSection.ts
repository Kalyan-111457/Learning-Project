import api from "./api";
import { CourseSections } from "@/types/CourseSection";

export const CreateAndUpdateSection=async(data:CourseSections)=>{
    return await api.post("/sections/createandupdatesection",data);
}

export const AllSectionsData=async()=>{
    return await api.get("/sections/AllSections");
}


export const sectionsbasedoncourseId=async(courseid:number)=>{
    return await api.post(`/sections/course/${courseid}`);
}

export const sectionbyid=async(sectionid:number)=>{
    return await api.post(`/sections/${sectionid}`);
}

export const deletesection=async(sectionid:number)=>{
    return await api.post(`/sections/deletesection/${sectionid}`);
}

export const reordersectionsbasedoncourseid=async(courseid:number)=>{
    return await api.post(`/sections/reorder/${courseid}`);
}