export interface Course {
    id?: number
    title: string,
    description: string,
    thumbnail: string,
    level: string,
    isPublished: boolean
}

export interface CourseCreation {
    title: string,
    description: string,
    thumbnail: string,
    level: string,
    isPublished: boolean
}

export interface SelectedCourse{
    courses:Course[],
    selectedcourse:Course| null,
    loading:boolean,
    error:string | null;
}
