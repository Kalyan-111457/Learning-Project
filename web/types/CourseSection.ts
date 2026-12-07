export interface CourseSections{
    id?:number,
    courseId:number,
    title:string,
    description:string,
    content:string,
    videoUrl:string,
    order?:number,
    isdeleted?:boolean
}


export interface CourseSectionReducer{
    AllCourseSection:CourseSections[],
    coursesection:CourseSections | null,
    loading:boolean | null,
    error:string | null
}
