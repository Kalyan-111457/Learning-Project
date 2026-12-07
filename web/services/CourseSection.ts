import api from "./api";
import { CourseSections } from "@/types/CourseSection";

export const CreateAndUpdateSection=async(data:CourseSections)=>{
    return (await api.post("/sections/createandupdatesection",data)).data;
}

export const AllSectionsData=async()=>{
    return (await api.get("/sections/AllSections")).data;
}


export const sectionsbasedoncourseId=async(courseid:number)=>{
    return (await api.get(`/sections/course/${courseid}`)).data;
}

export const sectionbyid=async(sectionid:number)=>{
    return (await api.get(`/sections/${sectionid}`)).data;
}

export const deletesection=async(sectionid:number)=>{
    await api.post(`/sections/deletesection/${sectionid}`);
    return sectionid;
}

export const reordersectionsbasedoncourseid=async(courseid:number, sectionIds:number[])=>{
    return (await api.post(`/sections/reorder/${courseid}`, { sectionIds })).data;
}
