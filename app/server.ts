import "reflect-metadata";
import { createExpressServer } from "routing-controllers";
import { UserController } from "./controllers/UserController";
import { CourseController } from "./controllers/CourseController";
import { CourseSectionController } from "./controllers/CourseSectionController";
import { SectionQuestionController } from "./controllers/SectionQuestionController";
import { EnrollmentController } from "./controllers/EnrollmentController";
import { SectionProgressController } from "./controllers/SectionProgressController";

import { authorizationChecker, currentUserChecker } from "./middlewares/AuthChecker";

const app = createExpressServer({
    controllers: [UserController, CourseController, CourseSectionController, SectionQuestionController, EnrollmentController, SectionProgressController],
    authorizationChecker,
    currentUserChecker
});
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
