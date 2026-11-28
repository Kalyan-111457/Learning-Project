import { PrismaClient } from "@prisma/client";
import { SectionProgress } from "../models/SectionProgress";

interface SectionWithProgress {
    progress: unknown[];
}

interface EnrollmentWithSections {
    course: {
        id: number;
        title: string;
        sections: SectionWithProgress[];
    };
}

export class SectionProgressRepository {
    private readonly prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }


    async marksectioncomplete(data: SectionProgress) {

        const userid = await this.prisma.user.findFirst({
            where: {
                id: data.userId,
                isdeleted: false
            }
        })


        const sectionid = await this.prisma.courseSection.findFirst({
            where: {
                id: data.sectionId,
                isdeleted: false,
                course: {
                    isPublished: true,
                    isdeleted: false
                }
            }
        })


        if (!userid || !sectionid) {
            return null;
        }


        const enrollmentcheck = await this.prisma.enrollment.findFirst({
            where: {
                userId: data.userId,
                courseId: sectionid.courseId,
                isdeleted: false,

            }
        });

        if (!enrollmentcheck) {
            return null;
        }


        const sectionproress = await this.prisma.sectionProgress.upsert({
            where: {
                userId_sectionId: {
                    userId: data.userId,
                    sectionId: data.sectionId
                }
            },
            update: {
                isCompleted: true,
                completedAt: new Date()
            },
            create: {
                userId: data.userId,
                sectionId: data.sectionId,
                isCompleted: true,
                completedAt: new Date()
            }




        })
        return "updated the course";

    }


    async marksectionincomplete(data: SectionProgress) {
        const usercheck = await this.prisma.user.findFirst({
            where: {
                id: data.userId,
                isdeleted: false
            }
        })


        const sectionid = await this.prisma.courseSection.findFirst({
            where: {
                id: data.sectionId,
                isdeleted: false,
                course: {
                    isdeleted: false,
                    isPublished: true
                }
            }
        });


        if (!usercheck || !sectionid) {
            return null
        }


        const sectionprogress=await this.prisma.sectionProgress.findFirst({
            where:{
                userId:data.userId,
                sectionId:data.sectionId,
            }
        })


        if(!sectionprogress){
            return null;
        }

        await this.prisma.sectionProgress.update({
            where: {
                userId_sectionId: {
                    userId: data.userId,
                    sectionId: data.sectionId
                }
            },
            data: {
                isCompleted: false,
                completedAt: null
            }
        })
        return "marked the section incomplete";
    }



    async getprogressbyuserid(userid:number){
        const user=await this.prisma.user.findFirst({
            where:{
                id:userid,
                isdeleted:false
            }
        })

        if(!user){
            return null;
        }

        const getallrecords=await this.prisma.sectionProgress.findMany({
            where:{
                userId:userid,
                section:{
                    isdeleted:false,
                    course:{
                        isPublished:true,
                        isdeleted:false
                    }
                }
            },
            include:{
                section:{
                    include:{
                        course:true
                    }
                }
            },
            orderBy:{
                id:"asc"
            }
        })

        return getallrecords;
    }


    async getprogressbysectionid(sectionid:number){
        const sectioncheck=await this.prisma.courseSection.findFirst({
            where:{
                id:sectionid,
                isdeleted:false,
                course:{
                    isdeleted:false,
                    isPublished:true
                }
            }
        })

        if(!sectioncheck){
            return null;
        }


        const data=await this.prisma.sectionProgress.findMany({
            where:{
                sectionId:sectionid,
                user:{
                    isdeleted:false
                }
            },
            include:{
                section:{
                    include:{
                        course:true
                    }
                }
            },
            orderBy:{
                sectionId:"asc"
            }
        })

        return data;
    }



    async getcompletedsectionsbyuserid(userid:number){

        const useridcheck=await this.prisma.user.findFirst({
            where:{
                id:userid,
                isdeleted:false
            }
        })

        if(!useridcheck){
            return null;
        }


        const checkallcompletedsections=await this.prisma.sectionProgress.findMany({
            where:{
                userId:userid,
                isCompleted:true,
                section:{
                    isdeleted:false,
                    course:{
                        isdeleted:false
                    }
                }
            },
            include:{
                section:{
                    include:{
                        course:true
                    }
                }
            },
            orderBy:{
                sectionId:"asc"
            }
        });
        return checkallcompletedsections;
    }

    
async GetCourseProgressByUserId(userId: number) {

    // Step 1: Check user
    const checkuser = await this.prisma.user.findFirst({
        where: {
            id: userId,
            isdeleted: false
        }
    });

    if (!checkuser) {
        return null;
    }

    // Step 2: Get enrolled courses
    const enrollments = await this.prisma.enrollment.findMany({
        where: {
            userId: userId,
            isdeleted: false,
            course: {
                isdeleted: false
            }
        },
        include: {
            course: {
                include: {
                    sections: {
                        where: {
                            isdeleted: false
                        },
                        include: {
                            progress: {
                                where: {
                                    userId: userId,
                                    isCompleted: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });

    // Step 3: Calculate course progress
    const courseprogress = enrollments.map((enrollment: EnrollmentWithSections) => {

        const sections = enrollment.course.sections;

        const totalSections = sections.length;

        const completedSections = sections.filter(
            (section: SectionWithProgress) => section.progress.length > 0
        ).length;

        const percentage = totalSections === 0
            ? 0
            : Math.round((completedSections / totalSections) * 100);

        return {
            courseId: enrollment.course.id,
            courseTitle: enrollment.course.title,
            totalSections,
            completedSections,
            remainingSections: totalSections - completedSections,
            percentage
        };
    });

    // Step 4: Return course progress
    return courseprogress;
}




}