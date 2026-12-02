import { User, UserState } from "@/types/User";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createandupdateuser, listofusers, login } from "@/services/UserService";
import { deletecourse } from "@/services/CourseService";

export const UserCreation = createAsyncThunk("/Users/CreateAndUpdate", async (data: User) => {
    await createandupdateuser(data);
})

export const deleteuser = createAsyncThunk("/Users/DeleteUser", async (id: number) => {
    await deletecourse(id);
})


export const listofusersdetails = createAsyncThunk("/Users/ListOfUsers", async () => {
    await listofusers();
});


export const loginuser = createAsyncThunk("/Users/Login", async (email: string, password: string) => {
    await login(email, password);
})


const initialState: UserState = {
    users: [],
    selecteduser: null,
    loading: false,
    error: null
}


const usersslice = createSlice({
    name: "UsersSlice",

    initialState,

    reducers: {

        setloading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },


        seterror(state, action: PayloadAction<string>) {
            state.error = action.payload;
        },

        selecteduser(state, action: PayloadAction<User | undefined>) {
            state.selecteduser = action.payload
        }

    },
    extraReducers(builder) {
        builder.addCase(UserCreation.pending, (state, action) => {
            state.loading = true,
                state.error = null
        })

            .addCase(UserCreation.fulfilled, (state, action) => {
                state.loading = false
                state.users.unshift(action.payload)
            })
            .addCase(UserCreation.rejected, (state, action) => {
                state.error = action.error.message ?? "User add failed"
            })


        builder.addCase(deleteuser.pending, (state, action) => {

            state.loading = true,
                state.error = null

        }).addCase(deleteuser.fulfilled, (state, action) => {
            state.users = state.users.filter((user) => user.id != action.payload);
            state.loading = false
        }).addCase(deleteuser.rejected, (state, action) => {
            state.error = action.error.message ?? "delete user failed"
        })


        builder.addCase(listofusersdetails.pending, (state, action) => {
            state.loading = true,
            state.error = null

        }).addCase(listofusersdetails.fulfilled,(state,action)=>{
            state.users=action.payload,
            state.loading=false
        }).addCase(listofusersdetails.rejected,(state,action)=>{
            state.error=action.error.message ?? "get list of users failed"
        })



        builder.addCase(loginuser.pending,(state,action)=>{
            state.loading=true,
            state.error=null
        }).addCase(loginuser.fulfilled,(state,action)=>{
            const index=state.users.findIndex((user)=>user.Email==action.payload && user.password==action.payload);

            if(index!=-1){
                return action.payload;
            }
        }).addCase(loginuser.rejected,(state,action)=>{
            state.error=action.error.message ?? "login user failed"
        })

    },

})