export interface CourseSectionQuestion{
    id?:number,
    sectionId:number,
    question:string,
    answer:string,
    order:number
}

export interface CourseSectionQuestionReducer{
    AllCourseSectionQuestion:CourseSectionQuestion[],
    SelecetdSectionQuestion:CourseSectionQuestion | null,
    loading:boolean,
    error:string | null
}