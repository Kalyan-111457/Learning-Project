import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/users/slice/userSlice";
import courseReducer from "../features/courses/slice/CourseSlice"
export const store=configureStore({
    reducer:{
        users:userReducer,
        courses:courseReducer
        

    }
})

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;