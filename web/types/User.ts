export interface User {
    id?: number,
    fullname: string,
    Email: string,
    password: string,
    IsAdmin: boolean,
    Address: string,
    PhoneNo: string,
    isdeleted: boolean
}


export interface UserState {
    users: User[],
    selecteduser: User | null,
    loading: boolean,
    error: string | null
}


export interface CreateUserRequest {
    fullname: string;
    Email: string;
    password: string;
    IsAdmin: boolean;
    Address: string;
    PhoneNo: string;
}