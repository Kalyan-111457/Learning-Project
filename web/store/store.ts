import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/users/slice/userSlice";
import courseReducer from "../features/courses/slice/CourseSlice"
import sectionReducer from "../features/sections/slice/sectionSlice";
import questionReducer from "../features/questions/slice/QuestionSlice";
import enrollmentReducer from "../features/enrollments/slice/EnrollmentSlice";
export const store=configureStore({
    reducer:{
        users:userReducer,
        courses:courseReducer,
        sections:sectionReducer,
        questions:questionReducer,
        enrollments:enrollmentReducer
        

    }
})

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
