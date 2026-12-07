import api from "./api";
import { CourseSectionQuestion } from "@/types/CourseSectionQuestions";

export const CreateAndUpdateQuestions=async(data:CourseSectionQuestion)=>{
    return (await api.post("/questions/createandupdatequestion",data)).data;
}

export const AllQuestions=async()=>{
    return (await api.get("/questions/AllQuestions")).data;
}


export const QuestionsBasedonSectionId=async(sectionid:number)=>{
    return (await api.get(`/questions/section/${sectionid}`)).data;
}

export const QuestionById=async(QuestionById:number)=>{
    return (await api.get(`/questions/${QuestionById}`)).data;
}


export const deleteQuestionById=async(QuestionId:number)=>{
    await api.post(`/questions/deletequestion/${QuestionId}`);
    return QuestionId;
}


export const reorderquestionbasedonsectionid=async(sectionId:number, questionIds:number[])=>{
    return (await api.post(`/questions/reorder/${sectionId}`, { questionIds })).data;
}
