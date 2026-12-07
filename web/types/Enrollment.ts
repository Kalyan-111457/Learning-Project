export interface Enrollment{
    id?:number,
    userId:number,
    courseId:number,
    enrolledAt?:string
}


export interface EnrollmentReducer{
    AllEnrollments:Enrollment[],
    selectedEnrollment:Enrollment | null,
    loading:boolean,
    error:string | null
}
