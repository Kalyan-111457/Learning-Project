import api from "./api";
import { CourseSectionQuestion } from "@/types/CourseSectionQuestions";

export const CreateAndUpdateQuestions=async(data:CourseSectionQuestion)=>{
    await api.post("/questions/createandupdatequestion",data);
}

export const AllQuestions=async()=>{
    await api.get("/questions/AllQuestions");
}


export const QuestionsBasedonSectionId=async(sectionid:number)=>{
    await api.post(`/questions/section/${sectionid}`);
}

export const QuestionById=async(QuestionById:number)=>{
    await api.post(`questions/${QuestionById}`);
}


export const deleteQuestionById=async(QuestionId:number)=>{
    await api.post(`questions/deletequestion/${QuestionId}`);
}


export const reorderquestionbasedonsectionid=async(sectionId:number)=>{
    await api.post(`questions/reorder/${sectionId}`)
}