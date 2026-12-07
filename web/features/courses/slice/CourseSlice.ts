import { Course,SelectedCourse } from "@/types/Course";

import { AllCourses, createcourse, deletecourse, publishcourse } from "@/services/CourseService";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";


export const Createcourseasync=createAsyncThunk("/courses/createcourse",async(data:Course)=>{
    return await createcourse(data);
})


export const deletecourseasync=createAsyncThunk( "/courses/deletecourse/",async(id:number)=>{
    return await deletecourse(id);
})

export const getallcourses=createAsyncThunk("/courses/AllCourses",async()=>{
    return await AllCourses();
})


export const publishcourseasync=createAsyncThunk("/courses/publishcourses",async(id:number)=>{
    return await publishcourse(id);
})

const initialState:SelectedCourse={
    courses:[],
    selectedcourse: null,
    loading:false,
    error: null
}

export const Courseslice=createSlice({
    name:"course sclice",
    initialState,
    reducers:{
        setloading(state,action:PayloadAction<boolean>){
            state.loading=action.payload
        },

        seterror(state,action:PayloadAction<string | null>){
            state.error=action.payload
        },

        selectedcourse(state,action:PayloadAction<Course | null>){
            state.selectedcourse=action.payload;
        }
    },

    extraReducers:(builder)=>{
        builder.addCase(Createcourseasync.pending, (state,action)=>{
            state.loading=true,
            state.error=null;
        })
        .addCase(Createcourseasync.fulfilled,(state,action)=>{
            state.loading=false;
            state.courses.push(action.payload)
        })
        .addCase(Createcourseasync.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.error.message ?? "course creation failed";
        })


        builder.addCase(deletecourseasync.pending,(state,action)=>{
            state.loading=true
            state.error=null
        })
        .addCase(deletecourseasync.fulfilled,(state,action)=>{
            state.courses=state.courses.filter((course)=>course.id!=action.payload);
            state.loading=false
        }).addCase(deletecourseasync.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.error.message ?? "Course deletion failed"
        })



        builder.addCase(getallcourses.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(getallcourses.fulfilled,(state,action)=>{
            state.courses=action.payload
        }).addCase(getallcourses.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message ?? "Get All Courses Failed";
        })


        builder.addCase(publishcourseasync.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(publishcourseasync.fulfilled,(state,action)=>{
            state.loading=false;

            const index=state.courses.findIndex((course)=>course.id==action.payload.id);

            if(index!=-1){
                state.courses[index]=action.payload

            }


        }).addCase(publishcourseasync.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.error.message ?? "publish course failed";
        })





    }
})
export default Courseslice.reducer;
