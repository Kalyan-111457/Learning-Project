import { SectionProgressService } from "../services/SectionProgressService";
import { SectionProgress } from "../models/SectionProgress";
import { Authorized, Body, Get, HttpCode, JsonController, Param, Post } from "routing-controllers";


@Authorized()
@JsonController("/sectionprogress")
export class SectionProgressController {
    private readonly service: SectionProgressService;

    constructor() {
        this.service = new SectionProgressService();
    }

    @Post("/complete")
    @HttpCode(200)
    async MarkSectionComplete(@Body() data: SectionProgress) {
        return this.service.MarkSectionComplete(data);
    }

    @Post("/incomplete")
    @HttpCode(200)
    async MarkSectionIncomplete(@Body() data: SectionProgress) {
        return this.service.MarkSectionIncomplete(data);
    }

    @Get("/user/:userId")
    @HttpCode(200)
    async ProgressByUser(@Param("userId") userId: number) {
        return this.service.GetProgressByUserId(userId);
    }

    @Get("/section/:sectionId")
    @HttpCode(200)
    async ProgressBySection(@Param("sectionId") sectionId: number) {
        return this.service.GetProgressBySectionId(sectionId);
    }

    @Get("/user/:userId/completed")
    @HttpCode(200)
    async CompletedSectionsByUser(@Param("userId") userId: number) {
        return this.service.GetCompletedSectionsByUserId(userId);
    }

    @Get("/user/:userId/courseprogress")
    @HttpCode(200)
    async CourseProgressByUser(@Param("userId") userId: number) {
        return this.service.GetCourseProgressByUserId(userId);
    }
}
