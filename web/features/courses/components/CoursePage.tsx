"use client"

import { useState,useEffect } from "react"
import { Createcourseasync,deletecourseasync, getallcourses,publishcourseasync} from "../slice/CourseSlice";
import { Course } from "@/types/Course";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxhook";
import { useParams } from "next/navigation";

export default function CoursePage(){

    const [showform,setshowform]=useState<boolean>(false);

    const [editingcourse,setEditingCourse]=useState<Course | null>(null);

    const dispatch=useAppDispatch();

    const{courses,loading,error}=useAppSelector((state)=>state.courses);

    const {courseId}=useParams<{courseId:string}>();


    useEffect(()=>{
        dispatch(getallcourses());
    },[dispatch])



    const handledelete=async()=>{
        const confirmresult=window.confirm("Are u want to delete the course");


        if(!confirmresult){
            return;
        }


        try{
            await dispatch(deletecourseasync(Number(courseId))).unwrap();
            await dispatch(getallcourses()).unwrap();
        }catch(error){
            console.error("Course deletion is failed",error);
        }
    }


    const handlepublish=async()=>{
        const confirmresult=window.confirm("Are u sure to publish the course");

        if(!confirmresult){
            return;
        }

        try{
            await dispatch(publishcourseasync(Number(courseId)));
            await dispatch(getallcourses()).unwrap();
        }
        catch(error){
            console.error("Course publishing failed:", error);
        }
    }


    const handlesubmit=async(data:Course)=>{
        try{
            await dispatch(Createcourseasync(data)).unwrap();
            await dispatch(getallcourses()).unwrap();
            setshowform(false);
            setEditingCourse(null);

        }catch(error){
            console.error("Course save failed",error);
        }
    }

}
