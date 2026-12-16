"use client"

import { useState, useEffect } from "react"
import { Createcourseasync, deletecourseasync, getallcourses, publishcourseasync } from "../slice/CourseSlice";
import { Course } from "@/types/Course";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxhook";
import { useParams } from "next/navigation";
import CourseForm from "./CourseForm";
import CourseList from "./CourseList";

export default function CoursePage() {

    const [showform, setshowform] = useState<boolean>(false);

    const [editingcourse, setEditingCourse] = useState<Course | null>(null);

    const dispatch = useAppDispatch();

    const { courses, loading, error } = useAppSelector((state) => state.courses);

    const { courseId } = useParams<{ courseId: string }>();


    useEffect(() => {
        dispatch(getallcourses());
    }, [dispatch])



    const handledelete = async (id: number) => {
        const confirmresult = window.confirm("Are u want to delete the course");


        if (!confirmresult) {
            return;
        }


        try {
            await dispatch(deletecourseasync(id)).unwrap();
            await dispatch(getallcourses()).unwrap();
        } catch (error) {
            console.error("Course deletion is failed", error);
        }
    }


    const handlepublish = async (id: number) => {
        const confirmresult = window.confirm("Are u sure to publish the course");

        if (!confirmresult) {
            return;
        }

        try {
            await dispatch(publishcourseasync(id));
            await dispatch(getallcourses()).unwrap();
        }
        catch (error) {
            console.error("Course publishing failed:", error);
        }
    }


    const handlesubmit = async (data: Course) => {
        try {
            await dispatch(Createcourseasync(data)).unwrap();
            await dispatch(getallcourses()).unwrap();
            setshowform(false);
            setEditingCourse(null);

        } catch (error) {
            console.error("Course save failed", error);
        }
    }

    const handleedit = async (course: Course) => {
        setEditingCourse(course);
        setshowform(true);

    }


    return (
        <>
            <div>
                <h1>My Courses</h1>
            </div>

            <div>
                <p>we can create manage and update the courses</p>
            </div>

            {showform &&

                <CourseForm
                    course={editingcourse}
                    onSubmit={handlesubmit}
                    onCancel={() => {
                        setEditingCourse(null);
                        setshowform(false);
                    }}



                />


            }


            {error &&

                <div>
                    <p>{error};
                    </p>
                </div>

            }

            {loading && courses.length==0 ?(


<p>loading ...</p>

            ):(
            
            <CourseList
                courses={courses}
                onEdit={handleedit}
                ondelete={handledelete}
                onpublish={handlepublish}

                />
            )}

            

        </>
    )

}
