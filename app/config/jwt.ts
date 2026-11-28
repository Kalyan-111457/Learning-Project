import { readFileSync } from "fs";
import { resolve } from "path";

import { SignOptions } from "jsonwebtoken";


export const privatekey=readFileSync(resolve(process.cwd(),"config/keys/private.pem"),"utf8");

export const publickey=readFileSync(resolve(process.cwd(),"config/keys/public.pem"),"utf8");

export const jwtIssuer = "learning-project";
export const jwtAudience = "learning-project-client";

// Expiry configuration
export const accessTokenExpiry = "1h";
export const refreshTokenExpiry = "7d";
export const refreshTokenExpiryMs = 7 * 24 * 60 * 60 * 1000; // keep in sync with refreshTokenExpiry


export const jwtoptions:SignOptions={
    algorithm:"RS512",
    expiresIn:accessTokenExpiry,
    issuer:jwtIssuer,
    audience:jwtAudience
}

export const refreshjwtoptions:SignOptions={
    algorithm:"RS512",
    expiresIn:refreshTokenExpiry,
    issuer:jwtIssuer,
    audience:jwtAudience
}
