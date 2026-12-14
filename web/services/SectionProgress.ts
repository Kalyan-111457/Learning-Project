import api from "./api";
import { SectionProgress } from "@/types/SectIonProgress";

export const marksectioncomplete = async (data: SectionProgress) => {
    return (await api.post("/sectionprogress/complete", data)).data;
}

export const marksectionincomplete = async (data: SectionProgress) => {
    return (await api.post('/sectionprogress/incomplete', data)).data;
}

export const getprogressonuserid = async (UserId: number) => {
    return (await api.get(`/sectionprogress/user/${UserId}`)).data;
}

export const getprogressbysection = async (sectionid: number) => {
    return (await api.get(`/sectionprogress/section/${sectionid}`)).data;
}

export const completedsectionsbbyuserid = async (userid: number) => {
    return (await api.get(`/sectionprogress/user/${userid}/completed`)).data;
}

export const getcourseprogressbyuserid = async (userid: number) => {
    return (await api.get(`/sectionprogress/user/${userid}/courseprogress`)).data;
}
