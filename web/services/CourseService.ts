import { api } from "./api";
import { Course, CourseCreation } from "@/types/Course";

export const createcourse = async (
    data: CourseCreation
): Promise<Course> => {

    const response = await api.post(
        "/courses/createandupdatecourse",
        data
    );

    return response.data;
};

export const deletecourse = async (
    id: number
): Promise<number> => {

    const response = await api.post(
        `/courses/deletecourse/${id}`
    );

    if (response.status !== 200) {
        throw new Error("Course deletion failed");
    }

    return id;
};



export const AllCourses = async (): Promise<Course[]> => {

    const response = await api.get("/courses/AllCourses");

    return response.data;
};



export const publishcourse = async (
    id: number
): Promise<Course> => {

    const response = await api.post(
        "/courses/publishcourses",
        null,
        {
            params: { id }
        }
    );

    return response.data;
};