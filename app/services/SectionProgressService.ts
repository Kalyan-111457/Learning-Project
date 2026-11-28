import { SectionProgress } from "../models/SectionProgress";
import { SectionProgressRepository } from "../Repositories/SectionProgressRepository";

export class SectionProgressService {
    private readonly sectionprogressrepository: SectionProgressRepository;

    constructor() {
        this.sectionprogressrepository = new SectionProgressRepository();
    }


    private validateId(id: number, name: string) {
        if (!Number.isInteger(id) || id <= 0) {
            throw new Error(`the ${name} must be greater than zero`);
        }
    }


    async MarkSectionComplete(data: SectionProgress) {
        this.validateId(data.userId, "user id");
        this.validateId(data.sectionId, "section id");

        const result = await this.sectionprogressrepository.marksectioncomplete(data);
        if (!result) {
            throw new Error("user or section not found, or user is not enrolled in this course");
        }
        return result;
    }


    async MarkSectionIncomplete(data: SectionProgress) {
        this.validateId(data.userId, "user id");
        this.validateId(data.sectionId, "section id");

        const result = await this.sectionprogressrepository.marksectionincomplete(data);
        if (!result) {
            throw new Error("user, section or section progress not found");
        }
        return result;
    }


    async GetProgressByUserId(userId: number) {
        this.validateId(userId, "user id");

        const result = await this.sectionprogressrepository.getprogressbyuserid(userId);
        if (!result) {
            throw new Error("user not found");
        }
        return result;
    }


    async GetProgressBySectionId(sectionId: number) {
        this.validateId(sectionId, "section id");

        const result = await this.sectionprogressrepository.getprogressbysectionid(sectionId);
        if (!result) {
            throw new Error("section not found");
        }
        return result;
    }


    async GetCompletedSectionsByUserId(userId: number) {
        this.validateId(userId, "user id");

        const result = await this.sectionprogressrepository.getcompletedsectionsbyuserid(userId);
        if (!result) {
            throw new Error("user not found");
        }
        return result;
    }


    async GetCourseProgressByUserId(userId: number) {
        this.validateId(userId, "user id");

        const result = await this.sectionprogressrepository.GetCourseProgressByUserId(userId);
        if (!result) {
            throw new Error("user not found");
        }
        return result;
    }
}
