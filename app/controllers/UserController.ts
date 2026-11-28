import { UserService } from "../services/UserService";
import { UserTable } from "../models/User";
import { Authorized, Body, BodyParam, CurrentUser, HttpCode, JsonController, Param, Post, QueryParam, Req } from "routing-controllers";
import { Request } from "express";
import { SessionService } from "../services/SessionService";
import { jwtpayload } from "../models/jwtpayload";


@JsonController("/Users")

export class UserController {

    private readonly UserService: UserService
    private readonly SessionService: SessionService

    constructor() {
        this.UserService = new UserService();
        this.SessionService = new SessionService();

    }

    @HttpCode(200)
    @Post("/CreateAndUpdate")
    async CreateAndUpdateUser(@Body() User:UserTable){
        return this.UserService.CreateAndUpdateService(User);
    }


    @HttpCode(200)
    @Authorized()
    @Post("/DeleteUser/:id")
    async DeleteUser(@Param("id") id:number){
        return this.UserService.deleteservice(id)
    }


    @HttpCode(200)
    @Authorized()
    @Post("/ListOfUsers")
    async ListOfUsers(){
        return this.UserService.listofusersservice();
    }


    @HttpCode(200)
    @Post("/Login")
    async LoginUser(@QueryParam("id") id:number,@QueryParam("email") email:string,@QueryParam("password") password:string,@Req() req:Request){
        return this.UserService.loginusers(id,email,password,req.headers["user-agent"],req.ip);
    }


    // Public: exchange refresh token for a new access + refresh token
    @HttpCode(200)
    @Post("/RefreshToken")
    async RefreshToken(@BodyParam("refreshToken") refreshToken:string){
        return this.SessionService.refresh(refreshToken);
    }


    // Logout current session (device)
    @Authorized()
    @HttpCode(200)
    @Post("/Logout")
    async Logout(@CurrentUser() user:jwtpayload){
        return this.SessionService.logout(user.sid);
    }


    // Logout from all devices
    @Authorized()
    @HttpCode(200)
    @Post("/LogoutAll")
    async LogoutAll(@CurrentUser() user:jwtpayload){
        return this.SessionService.logoutAll(Number(user.sub));
    }


}