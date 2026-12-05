export interface Enrollment{
    id?:number,
    UserId:number,
    CourseId:number,
    enrolledAt:Date
}


export interface EnrollmentReducer{
    AllEnrollments:Enrollment[],
    selectedEnrollment:Enrollment | null,
    loading:boolean,
    error:string | null
}