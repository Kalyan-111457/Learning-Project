import { AllEnrollments, checkenrollment, CreateEnrollment, deleteenrollment, getenrollmetsbasedoncourseid } from "@/services/EnrollmentService";
import { Enrollment,EnrollmentReducer } from "@/types/Enrollment";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";



const createenrollmets=createAsyncThunk("/enrollments/createenrollment",async(data:Enrollment)=>{
    await CreateEnrollment(data);
})
const allenrollments=createAsyncThunk("/enrollment/AllEnrollments",async()=>{
    await AllEnrollments();
})

const getenrollmentsbasedonuserid=createAsyncThunk("/enrollment/user",async(userId:number)=>{
    await getenrollmetsbasedoncourseid(userId);
})


const getenrollmentbasedoncourseid=createAsyncThunk("/enrollments/course",async(courseid:number)=>{
    await getenrollmetsbasedoncourseid(courseid);
})


const checkenrollments=createAsyncThunk("/enrollment/checkenrollment",async(data:Enrollment)=>{
    await checkenrollment(data);
})

const delete_enrollment=createAsyncThunk("/enrollmwnt/deleteenrollment",async(id:number)=>{
    await deleteenrollment(id);
})


const initialState:EnrollmentReducer={
    AllEnrollments:[],
    selectedEnrollment:null,
    loading:false,
    error:null
}



const createenrollmentslice=createSlice({
    name:"Enrollment Slice",

    initialState,

    reducers:{
        setloading(state,action:PayloadAction<boolean>){
            state.loading=action.payload;
        },


        seterror(state,action:PayloadAction<string>){
            state.error=action.payload;
        },


        setselectedenrollment(state,action:PayloadAction<Enrollment>){
            state.selectedEnrollment=action.payload;
        }
    },

    extraReducers(builder) {
        builder.addCase(createenrollmets.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(createenrollmets.fulfilled,(state,action)=>{
            state.AllEnrollments.push(action.payload);
            state.loading=false
        }).addCase(createenrollmets.rejected,(state,action)=>{
            state.error=action.error.message ?? "Create Enrollment Rejected";
        })



        builder.addCase(allenrollments.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(allenrollments.fulfilled,(state,action)=>{
            state.loading=false,
            state.AllEnrollments=action.payload;
        }).addCase(allenrollments.rejected,(state,action)=>{
            state.error=action.error.message ?? "All Enrollments ws Rejected";
        })



        builder.addCase(getenrollmentsbasedonuserid.pending,(state,action)=>{
            state.loading=true,
            state.error=null

        }).addCase(getenrollmentbasedoncourseid.fulfilled,(state,action)=>{
            state.loading=false,
            state.AllEnrollments=state.AllEnrollments.filter((course)=>course.CourseId==action.payload);
        }).addCase(getenrollmentbasedoncourseid.rejected,(state,action)=>{
            state.error=action.error.message ?? "get enrollment based on course id rejected";
        })


        builder.addCase(getenrollmentbasedoncourseid.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(getenrollmentbasedoncourseid.fulfilled,(state,action)=>{
            state.AllEnrollments=state.AllEnrollments.filter((course)=>course.CourseId==action.payload);
            state.loading=false
        }).addCase(getenrollmentbasedoncourseid.rejected,(state,action)=>{
            state.error=action.error.message ?? "Get Enrollments based on course id is failed";
        })



        builder.addCase(delete_enrollment.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(delete_enrollment.fulfilled,(state,action)=>{
            state.loading=false,
            state.AllEnrollments=state.AllEnrollments.filter((course)=>course.id!=action.payload);

        }).addCase(delete_enrollment.rejected,(state,action)=>{
            state.error=action.error.message ?? "Delete enrollment is rejected"
        })
    },
})

