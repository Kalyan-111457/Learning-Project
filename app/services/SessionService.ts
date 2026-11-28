import { UnauthorizedError } from "routing-controllers";
import { SessionRepository } from "../Repositories/SessionRepository";
import { generatetoken } from "./JWTService";
import { jwtpayload } from "../models/jwtpayload";
import { accessTokenExpiry, refreshTokenExpiry, refreshTokenExpiryMs } from "../config/jwt";

interface SessionUser {
    id: number;
    Email: string;
    fullname: string;
    IsAdmin: boolean;
}

export class SessionService {
    private readonly Repository: SessionRepository;

    constructor() {
        this.Repository = new SessionRepository();
    }

    private async issueTokens(user: SessionUser, sessionId: string) {
        const payload: jwtpayload = {
            sub: String(user.id),
            email: user.Email,
            fullname: user.fullname,
            role: user.IsAdmin ? "ADMIN" : "USER",
            sid: sessionId,
            type: "access"
        };

        const accessToken = generatetoken.generatetoken(payload);
        const refreshToken = generatetoken.generateRefreshToken({
            sub: String(user.id),
            sid: sessionId,
            type: "refresh"
        });

        // Store the new refresh token hash and slide the session expiry forward
        await this.Repository.updateRefreshToken(
            sessionId,
            generatetoken.hashToken(refreshToken),
            new Date(Date.now() + refreshTokenExpiryMs)
        );

        return {
            accessToken,
            refreshToken,
            tokenType: "Bearer",
            accessTokenExpiresIn: accessTokenExpiry,
            refreshTokenExpiresIn: refreshTokenExpiry,
            sessionId
        };
    }

    // Called on login: creates a new session and returns access + refresh tokens
    async createSession(user: SessionUser, userAgent?: string, ipAddress?: string) {
        const session = await this.Repository.createSession(
            user.id,
            new Date(Date.now() + refreshTokenExpiryMs),
            userAgent,
            ipAddress
        );

        return this.issueTokens(user, session.id);
    }

    // Exchange a valid refresh token for a new access + refresh token (rotation)
    async refresh(refreshToken: string) {
        if (!refreshToken) {
            throw new UnauthorizedError("Refresh token is required");
        }

        let decoded;
        try {
            decoded = generatetoken.verifyRefreshToken(refreshToken);
        } catch {
            throw new UnauthorizedError("Invalid or expired refresh token");
        }

        const session = await this.Repository.findSessionById(decoded.sid);

        if (!session || session.isRevoked || session.expiresAt < new Date() || session.user.isdeleted) {
            throw new UnauthorizedError("Session expired or logged out. Please login again");
        }

        // Token does not match the latest one issued -> an old token was reused.
        // Revoke the session to protect the user.
        if (session.refreshTokenHash !== generatetoken.hashToken(refreshToken)) {
            await this.Repository.revokeSession(session.id);
            throw new UnauthorizedError("Refresh token reuse detected. Please login again");
        }

        return this.issueTokens(session.user, session.id);
    }

    // Used by the auth checker on every protected request
    async isSessionActive(sessionId: string): Promise<boolean> {
        const session = await this.Repository.findSessionById(sessionId);
        return !!session && !session.isRevoked && session.expiresAt > new Date() && !session.user.isdeleted;
    }

    async logout(sessionId: string) {
        await this.Repository.revokeSession(sessionId);
        return { message: "Logged out successfully" };
    }

    async logoutAll(userId: number) {
        const result = await this.Repository.revokeAllUserSessions(userId);
        return { message: "Logged out from all devices", sessionsRevoked: result.count };
    }
}
