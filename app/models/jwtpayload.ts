export interface jwtpayload{
    sub:string,
    email:string,
    fullname:string,
    role:"USER" | "ADMIN",
    sid:string,          // session id
    type:"access"
}

export interface refreshpayload{
    sub:string,
    sid:string,          // session id
    type:"refresh"
}
