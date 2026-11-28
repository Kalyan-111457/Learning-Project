import { Action, UnauthorizedError, ForbiddenError } from "routing-controllers";
import { generatetoken } from "../services/JWTService";
import { SessionService } from "../services/SessionService";
import { jwtpayload } from "../models/jwtpayload";

const sessionService = new SessionService();

function extractToken(action: Action): string {
    const header: string | undefined = action.request.headers["authorization"];

    if (!header || !header.startsWith("Bearer ")) {
        throw new UnauthorizedError("Missing token. Send header: Authorization: Bearer <token>");
    }

    return header.substring("Bearer ".length).trim();
}

// Runs before every endpoint marked with @Authorized()
export async function authorizationChecker(action: Action, roles: string[]): Promise<boolean> {
    const token = extractToken(action);

    let payload: jwtpayload;
    try {
        payload = generatetoken.verifyToken(token);
    } catch {
        throw new UnauthorizedError("Invalid or expired token");
    }

    // Token is valid, but the session must still be active (not logged out / revoked)
    if (!payload.sid || !(await sessionService.isSessionActive(payload.sid))) {
        throw new UnauthorizedError("Session expired or logged out. Please login again");
    }

    // Make the logged-in user available to the request
    action.request.user = payload;

    // @Authorized("ADMIN") -> only admins allowed
    if (roles.length > 0 && !roles.includes(payload.role)) {
        throw new ForbiddenError("You do not have permission to access this resource");
    }

    return true;
}

// Lets controllers use @CurrentUser() user: jwtpayload
export async function currentUserChecker(action: Action): Promise<jwtpayload | undefined> {
    return action.request.user;
}
