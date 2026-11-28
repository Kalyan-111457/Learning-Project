import { PrismaClient } from "@prisma/client";

export class SessionRepository {
    private readonly Prisma: PrismaClient;

    constructor() {
        this.Prisma = new PrismaClient();
    }

    async createSession(userId: number, expiresAt: Date, userAgent?: string, ipAddress?: string) {
        return await this.Prisma.session.create({
            data: {
                userId,
                refreshTokenHash: "",
                expiresAt,
                userAgent,
                ipAddress
            }
        });
    }

    async updateRefreshToken(sessionId: string, refreshTokenHash: string, expiresAt: Date) {
        return await this.Prisma.session.update({
            where: { id: sessionId },
            data: { refreshTokenHash, expiresAt }
        });
    }

    async findSessionById(sessionId: string) {
        return await this.Prisma.session.findUnique({
            where: { id: sessionId },
            include: { user: true }
        });
    }

    async revokeSession(sessionId: string) {
        return await this.Prisma.session.updateMany({
            where: { id: sessionId },
            data: { isRevoked: true }
        });
    }

    async revokeAllUserSessions(userId: number) {
        return await this.Prisma.session.updateMany({
            where: { userId, isRevoked: false },
            data: { isRevoked: true }
        });
    }
}
