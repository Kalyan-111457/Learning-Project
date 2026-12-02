export interface CourseSection {
    id?: number,
    courseId: number,
    title: string,
    description: string,
    content: string,
    videoUrl: string,
    order?: number,
    isdeleted?: Boolean
}


export interface CourseSectionState {
    CourseSections: CourseSection[],
    selectedsection: CourseSection | null,
    error: string | null,
    loading: boolean
}