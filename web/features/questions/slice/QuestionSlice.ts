import { AllQuestions, CreateAndUpdateQuestions, deleteQuestionById, QuestionById, QuestionsBasedonSectionId, reorderquestionbasedonsectionid } from "@/services/CourseSectionQuestions";
import { CourseSectionQuestion,CourseSectionQuestionReducer } from "@/types/CourseSectionQuestions";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { act } from "react";

export const createandupdatequestions=createAsyncThunk("/questions/createandupdatequestion",async(data:CourseSectionQuestion)=>{
    await CreateAndUpdateQuestions(data);
})


export const allquestions=createAsyncThunk("/questions/AllQuestions",async()=>{
    await AllQuestions();
})

export const QuestionsBasedonSection_Id=createAsyncThunk("/questions/section",async(sectionid:number)=>{
    await QuestionsBasedonSectionId(sectionid)
})


export const QuestionBy_Id=createAsyncThunk("/questions/id",async(Questionid:number)=>{
    await QuestionById(Questionid);
})

export const deletequestionbyid=createAsyncThunk("questions/questionid",async(questionid:number)=>{
    await deleteQuestionById(questionid);
})


export const reorderquestionsbasedonsection_id=createAsyncThunk("questions/reorder",async(sectionid:number)=>{
    await reorderquestionbasedonsectionid(sectionid);
})


const initialState:CourseSectionQuestionReducer={
    AllCourseSectionQuestion:[],
    SelecetdSectionQuestion:null,
    loading:false,
    error: null
}

const createsliceforQuestions=createSlice({
    name:"Questions Slice",

    initialState,


    reducers:{
        setloading(state,action:PayloadAction<boolean>){
            state.loading=action.payload
        },

        seterror(state,action:PayloadAction<string | null>){
            state.error=action.payload
        },

        selecetdQuestion(state,action:PayloadAction<CourseSectionQuestion | null>){
            state.SelecetdSectionQuestion=action.payload
        }
    },
    extraReducers(builder) {
        builder.addCase(createandupdatequestions.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(createandupdatequestions.fulfilled,(state,action)=>{
            state.loading=false,
            const index=state.AllCourseSectionQuestion.findIndex((courseQuestions)=>courseQuestions.id==action.payload.id);


            if(index!=-1){
                state.AllCourseSectionQuestion[index]=action.payload
            }
            else{
                state.AllCourseSectionQuestion.push(action.payload);
            }
        }).addCase(createandupdatequestions.rejected,(state,action)=>{
            state.error=action.error.message ?? 'Create or Update rejecetd';
        })





        builder.addCase(allquestions.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(allquestions.fulfilled,(state,action)=>{
            state.AllCourseSectionQuestion=action.payload,
            state.loading=false
        }).addCase(allquestions.rejected,(state,action)=>{
            state.error=action.error.message ?? "All Question Data has not received";
        })



        builder.addCase(QuestionsBasedonSection_Id.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(QuestionsBasedonSection_Id.fulfilled,(state,action)=>{
            state.AllCourseSectionQuestion=state.AllCourseSectionQuestion.filter((coursequestion)=>coursequestion.sectionId==action.payload.id);

            state.loading=false
        }).addCase(QuestionsBasedonSection_Id.rejected,(state,action)=>{
            state.error=action.error.message ?? "Questions Based on the Section Id is Rejected";
        })


        builder.addCase(QuestionBy_Id.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(QuestionBy_Id.fulfilled,(state,action)=>{
            state.SelecetdSectionQuestion=state.AllCourseSectionQuestion.find((course)=>course.sectionId==action.payload.sectionId);
            state.loading=false
        }).addCase(QuestionBy_Id.rejected,(state,action)=>{
            state.error=action.error.message ?? "Question By Id is rejected";
        })


        builder.addCase(deletequestionbyid.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(deletequestionbyid.fulfilled,(state,action)=>{
            state.AllCourseSectionQuestion=state.AllCourseSectionQuestion.filter((course)=>course.id!=action.payload);
            state.loading=false
        }).addCase(deletequestionbyid.rejected,(state,action)=>{
            state.error=action.error.message ?? " delete the Question is Rejected";

        })


        builder.addCase(reorderquestionsbasedonsection_id.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(reorderquestionsbasedonsection_id.fulfilled,(state,action)=>{
            state.AllCourseSectionQuestion=state.AllCourseSectionQuestion.filter((course)=>course.sectionId==action.payload.id);
            state.loading=false
        }).addCase(reorderquestionsbasedonsection_id.rejected,(state,action)=>{
            state.error=action.error.message ?? "Reorder Questions has rejeted";
        })



    },
})