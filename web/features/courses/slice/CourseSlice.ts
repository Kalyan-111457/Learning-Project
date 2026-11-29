import { Course, CourseCreation, SelectedCourse } from "@/types/Course";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: SelectedCourse = {
    courses: [],
    selectedcourse: null,
    loading: false,
    error: null
}


const courseSlice = createSlice({
    name: "course",

    initialState,

    reducers: {


        setloading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload
        },

        seterror(state, action: PayloadAction<string | null>) {
            state.error = action.payload
        },


        addcourse(state, action: PayloadAction<Course>) {
            state.courses.push(action.payload);
        },

        updatecourse(state, action: PayloadAction<Course>) {
            const index = state.courses.findIndex((course) => course.id == action.payload.id);
            if (index != -1) {
                state.courses[index] = action.payload
            }
        },

        deleteuser(state, action: PayloadAction<Course["id"]>) {
            const courses = state.courses.filter((course) => course.id != action.payload);
            state.courses = courses
        },

        selectCourse(state, action: PayloadAction<Course | null>) {
            state.selectedcourse = action.payload;
        },

    }
})



export const { setloading, seterror, addcourse, updatecourse,selectCourse } = courseSlice.actions;


export default courseSlice.reducer;