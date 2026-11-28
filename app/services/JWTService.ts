import { jwtpayload, refreshpayload } from "../models/jwtpayload";
import jwt from "jsonwebtoken";
import { createHash } from "crypto";
import { privatekey, jwtoptions, refreshjwtoptions, publickey, jwtIssuer, jwtAudience } from "../config/jwt";

const verifyOptions: jwt.VerifyOptions = {
    algorithms: ["RS512"],
    issuer: jwtIssuer,
    audience: jwtAudience
};

export class generatetoken {
    static generatetoken(payload: jwtpayload): string {
        const token = jwt.sign(payload, privatekey, jwtoptions);
        return token;
    }

    static generateRefreshToken(payload: refreshpayload): string {
        return jwt.sign(payload, privatekey, refreshjwtoptions);
    }


    static verifyToken(token: string): jwtpayload {
        const decoded = jwt.verify(token, publickey, verifyOptions) as jwtpayload;

        if (decoded.type !== "access") {
            throw new Error("Not an access token");
        }

        return decoded;
    }

    static verifyRefreshToken(token: string): refreshpayload {
        const decoded = jwt.verify(token, publickey, verifyOptions) as refreshpayload;

        if (decoded.type !== "refresh") {
            throw new Error("Not a refresh token");
        }

        return decoded;
    }

    // Only the hash of the refresh token is stored in the database
    static hashToken(token: string): string {
        return createHash("sha256").update(token).digest("hex");
    }
}
