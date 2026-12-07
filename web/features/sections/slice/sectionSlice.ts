import { AllSectionsData, CreateAndUpdateSection, deletesection, reordersectionsbasedoncourseid, sectionbyid, sectionsbasedoncourseId } from "@/services/CourseSection";
import { CourseSections,CourseSectionReducer } from "@/types/CourseSection";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

export const createandupdatesection=createAsyncThunk("/sections/createandupdatesection",async(data:CourseSections)=>{
    return await CreateAndUpdateSection(data);
})

export const allsectionsdata=createAsyncThunk("/sections/AllSections",async()=>{
    return await AllSectionsData();
})


export const sectionsbasedoncourse_id=createAsyncThunk("/sections/course",async(id:number)=>{
    return await sectionsbasedoncourseId(id);
})


export const sectionby_id=createAsyncThunk("/sections/id",async(id:number)=>{
    return await sectionbyid(id);
})


export const deletesection_id=createAsyncThunk("/sections/deletesection",async(id:number)=>{
    return await deletesection(id);
})

export const reordersectionbasedoncourse_id=createAsyncThunk("/sections/reorder",async(data:{courseid:number;sectionIds:number[]})=>{
    return await reordersectionsbasedoncourseid(data.courseid,data.sectionIds);
});


const initialState:CourseSectionReducer={
    AllCourseSection:[],
    coursesection: null,
    loading:false,
    error: null
}

const createsectionslice=createSlice({
    name:"Section Slice",
    initialState,
    reducers:{

        setloading(state,action:PayloadAction<boolean>){
            state.loading=action.payload;
        },

        seterror(state,action:PayloadAction<string | null>){
            state.error=action.payload
        },

        selectedcoursesection(state,action:PayloadAction<CourseSections|  null>){
            state.coursesection=action.payload;
        }

    },
    extraReducers(builder) {
        builder.addCase(createandupdatesection.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(createandupdatesection.fulfilled,(state,action)=>{
            state.loading=false;


            const index=state.AllCourseSection.findIndex((coursesection)=>coursesection.id==action.payload.id);

            if(index==-1){
                state.AllCourseSection.push(action.payload);
            }
            else{
                state.AllCourseSection[index]=action.payload
            }


        }).addCase(createandupdatesection.rejected,(state,action)=>{
            state.error=action.error.message?? "create  or update is rejected";
        })




        builder.addCase(allsectionsdata.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(allsectionsdata.fulfilled,(state,action)=>{
            state.loading=false;
            state.AllCourseSection=action.payload;
        }).addCase(allsectionsdata.rejected,(state,action)=>{
            state.error=action.error.message ?? "all sections data is rejected";
        })


        builder.addCase(sectionsbasedoncourse_id.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(sectionsbasedoncourse_id.fulfilled,(state,action)=>{
            state.loading=false
            state.AllCourseSection=action.payload;
        }).addCase(sectionsbasedoncourse_id.rejected,(state,action)=>{
            state.error=action.error.message ?? "sections based on course id is failed";
        })


        builder.addCase(sectionby_id.pending,(state,action)=>{
            state.loading=false;
            state.error=null
        }).addCase(sectionby_id.fulfilled,(state,action)=>{
            state.loading=false;
            state.coursesection=action.payload;
        }).addCase(sectionby_id.rejected,(state,action)=>{
            state.error=action.error.message ?? "section by id details got rejected"
        })


        builder.addCase(deletesection_id.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(deletesection_id.fulfilled,(state,action)=>{
            state.AllCourseSection=state.AllCourseSection.filter((coursesection)=>coursesection.id!=action.payload);
            state.loading=false
        }).addCase(deletesection_id.rejected,(state,action)=>{
            state.error=action.error.message ?? "delete section got rejected";
        })


        builder.addCase(reordersectionbasedoncourse_id.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(reordersectionbasedoncourse_id.fulfilled,(state,action)=>{
            state.loading=false;

            state.AllCourseSection=action.payload;
        }).addCase(reordersectionbasedoncourse_id.rejected,(state,action)=>{
            state.error=action.error.message ?? "reorder detilas got failed";
        })
    },

})
export default createsectionslice.reducer;
